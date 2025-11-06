from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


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
class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: Optional[str] = None
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactMessageCreate(BaseModel):
    name: str
    email: str
    subject: Optional[str] = None
    message: str

# Portfolio data endpoint
@api_router.get("/portfolio")
async def get_portfolio():
    return {
        "name": "Niraj K. Viradiya",
        "title": "Media Creator & Content Strategist",
        "location": "Based in India",
        "tagline": "I Would Honestly say I'm in the turtle's Race. 🐢",
        "bio": "Niraj is an upcoming media magnet with a growing community of life affirmative audience. He enjoys fitness by cycling and rowing. A natural-born comedian for friends and family he knows how to lighten up the darkness in our spaces and lives.",
        "email": "nirajkviraddiya@gmail.com",
        "social": {
            "instagram": "https://instagram.com/nirajviradiya",
            "linkedin": "https://linkedin.com/in/nirajviradiya",
            "twitter": "https://twitter.com/nirajviradiya",
            "github": "https://github.com/nirajviradiya"
        },
        "interests": [
            "Soulmate", "Wisdom", "Food", "Travel", "Love", "Home",
            "Knowledge", "Life", "Friends", "Happiness", "Spirituality", "World"
        ],
        "skills": [
            {"name": "Content Creation", "level": 95},
            {"name": "Social Media Strategy", "level": 90},
            {"name": "Community Building", "level": 88},
            {"name": "Storytelling", "level": 92}
        ],
        "stats": {
            "experience": "5+",
            "projects": "50+",
            "community": "10K+",
            "satisfaction": "98%"
        },
        "services": [
            "Content Strategy",
            "Media Production",
            "Community Management",
            "Brand Development",
            "Social Media Marketing",
            "Creative Consulting"
        ],
        "projects": [
            {
                "id": 1,
                "title": "Life Affirmative Content Series",
                "category": "Content Creation",
                "description": "A comprehensive video series focusing on positive living and personal growth, reaching over 50K viewers.",
                "image": "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80",
                "tags": ["Video", "Community", "Storytelling"]
            },
            {
                "id": 2,
                "title": "Fitness Journey Campaign",
                "category": "Social Media",
                "description": "Documented cycling and rowing fitness journey, inspiring thousands to start their wellness path.",
                "image": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
                "tags": ["Fitness", "Inspiration", "Content"]
            },
            {
                "id": 3,
                "title": "Community Engagement Platform",
                "category": "Strategy",
                "description": "Built and managed a thriving online community focused on wisdom, spirituality, and personal development.",
                "image": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
                "tags": ["Community", "Engagement", "Growth"]
            },
            {
                "id": 4,
                "title": "Brand Storytelling Workshop",
                "category": "Education",
                "description": "Conducted workshops teaching authentic brand storytelling and content creation strategies.",
                "image": "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80",
                "tags": ["Workshop", "Education", "Branding"]
            },
            {
                "id": 5,
                "title": "Travel & Culture Vlogs",
                "category": "Video Content",
                "description": "Created engaging travel content exploring diverse cultures and sharing life experiences.",
                "image": "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80",
                "tags": ["Travel", "Video", "Culture"]
            },
            {
                "id": 6,
                "title": "Comedy & Wellness Series",
                "category": "Entertainment",
                "description": "A unique blend of comedy and wellness content helping people find joy in everyday moments.",
                "image": "https://images.unsplash.com/photo-1527525443983-6e60c75fff46?w=800&q=80",
                "tags": ["Comedy", "Wellness", "Entertainment"]
            }
        ],
        "experience": [
            {
                "year": "2020-PRESENT",
                "title": "Content Creator & Strategist",
                "company": "Independent",
                "location": "India"
            },
            {
                "year": "2018-2020",
                "title": "Social Media Manager",
                "company": "Digital Agency",
                "location": "India"
            },
            {
                "year": "2016-2018",
                "title": "Content Writer",
                "company": "Media House",
                "location": "India"
            }
        ],
        "education": [
            {
                "year": "2014-2018",
                "degree": "Bachelor in Mass Communication",
                "institution": "University of Mumbai",
                "location": "India"
            }
        ]
    }

# Contact message endpoints
@api_router.post("/contact", response_model=ContactMessage)
async def create_contact_message(input: ContactMessageCreate):
    message_dict = input.model_dump()
    message_obj = ContactMessage(**message_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = message_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.contact_messages.insert_one(doc)
    return message_obj

@api_router.get("/contact", response_model=List[ContactMessage])
async def get_contact_messages():
    messages = await db.contact_messages.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for msg in messages:
        if isinstance(msg['timestamp'], str):
            msg['timestamp'] = datetime.fromisoformat(msg['timestamp'])
    
    return messages

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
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