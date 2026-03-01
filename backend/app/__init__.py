import os
from flask import Flask
from datetime import timedelta
from .extensions import db, jwt, cors

basedir = os.path.abspath(os.path.dirname(os.path.dirname(__file__)))

def create_app():
    app = Flask(__name__)

    #-- 1. set config --
    db_path = os.path.join(basedir, 'library.db')
    app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{db_path}'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['JWT_SECRET_KEY'] = 'dev-secret-key-otakuscope'
    app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(days=7)

    # --- 2. initial apps ---
    cors.init_app(app)
    db.init_app(app)
    jwt.init_app(app)

    # --- 3. register blueprints ---
    # find and register all blueprints
    from .api.jikan import api_bp as jikan_bp
    from .api.auth import bp as auth_bp
    from .api.library import bp as library_bp
    from .api.recommend import bp as recommend_bp

    app.register_blueprint(jikan_bp)
    app.register_blueprint(auth_bp)
    app.register_blueprint(library_bp)
    app.register_blueprint(recommend_bp)

    # --- 4. create database tables ---
    with app.app_context():
        from . import models 
        db.create_all()

    return app