from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# Replace username, password and database name if needed
DATABASE_URL = "mysql+pymysql://root:Wxmu%401669@localhost/hospital"

engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()