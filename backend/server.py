from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

class Bookmark(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str = "default_user"
    surah_number: int
    surah_name: str
    ayah_number: int
    created_at: datetime = Field(default_factory=datetime.utcnow)

class BookmarkCreate(BaseModel):
    surah_number: int
    surah_name: str
    ayah_number: int

class UserPreference(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str = "default_user"
    last_read_surah: Optional[int] = None
    last_read_ayah: Optional[int] = None
    prayer_notifications_enabled: bool = True
    location: Optional[str] = None
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class PreferenceUpdate(BaseModel):
    last_read_surah: Optional[int] = None
    last_read_ayah: Optional[int] = None
    prayer_notifications_enabled: Optional[bool] = None
    location: Optional[str] = None

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Qara'a API - Quran Learning App"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# Bookmark endpoints
@api_router.post("/bookmarks", response_model=Bookmark)
async def create_bookmark(bookmark_input: BookmarkCreate):
    bookmark_dict = bookmark_input.dict()
    bookmark_obj = Bookmark(**bookmark_dict)
    await db.bookmarks.insert_one(bookmark_obj.dict())
    return bookmark_obj

@api_router.get("/bookmarks", response_model=List[Bookmark])
async def get_bookmarks():
    bookmarks = await db.bookmarks.find({"user_id": "default_user"}).sort("created_at", -1).to_list(100)
    return [Bookmark(**bookmark) for bookmark in bookmarks]

@api_router.delete("/bookmarks/{bookmark_id}")
async def delete_bookmark(bookmark_id: str):
    result = await db.bookmarks.delete_one({"id": bookmark_id, "user_id": "default_user"})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Bookmark not found")
    return {"message": "Bookmark deleted successfully"}

# User preferences endpoints
@api_router.get("/preferences", response_model=UserPreference)
async def get_preferences():
    prefs = await db.preferences.find_one({"user_id": "default_user"})
    if prefs:
        return UserPreference(**prefs)
    # Create default preferences if not exists
    default_prefs = UserPreference()
    await db.preferences.insert_one(default_prefs.dict())
    return default_prefs

@api_router.put("/preferences", response_model=UserPreference)
async def update_preferences(pref_update: PreferenceUpdate):
    prefs = await db.preferences.find_one({"user_id": "default_user"})
    
    if not prefs:
        # Create new preferences
        new_prefs = UserPreference(**pref_update.dict(exclude_none=True))
        await db.preferences.insert_one(new_prefs.dict())
        return new_prefs
    
    # Update existing preferences
    update_data = {k: v for k, v in pref_update.dict(exclude_none=True).items()}
    update_data["updated_at"] = datetime.utcnow()
    
    await db.preferences.update_one(
        {"user_id": "default_user"},
        {"$set": update_data}
    )
    
    updated_prefs = await db.preferences.find_one({"user_id": "default_user"})
    return UserPreference(**updated_prefs)

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
