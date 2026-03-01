from flask import Blueprint, request, jsonify
from flask.views import MethodView
from ..services.jikan_service import JikanService

# establish service instance
jikan_service = JikanService()

# define blueprint
api_bp = Blueprint('jikan', __name__, url_prefix='/api')

# --- 1. class views: search ---
class SearchView(MethodView):
    def get(self):
        # collect params
        params = {
            'q': request.args.get('q', '').strip(),
            'type': request.args.get('type', 'anime'),
            'sort': request.args.get('sort', 'score'),
            'genre': request.args.get('genre'),
            'rating': request.args.get('rating'),
            'year': request.args.get('year'),
            'page': request.args.get('page', '1')
        }
        data, status_code = jikan_service.search(params)
        return jsonify(data), status_code

# --- 2. class views: character details ---
class CharacterView(MethodView):
    def get(self, char_id):
        data, status_code = jikan_service.get_character(char_id)
        return jsonify(data), status_code

# --- 3. class views: top items ---
class TopView(MethodView):
    def get(self, media_type):
        data, status_code = jikan_service.get_top(media_type)
        return jsonify(data), status_code

# --- 4. class views: media details ---
class DetailsView(MethodView):
    def get(self, media_type, mal_id):
        data, status_code = jikan_service.get_details(media_type, mal_id)
        return jsonify(data), status_code
    
# register routes
api_bp.add_url_rule('/search', view_func=SearchView.as_view('search_view'))
api_bp.add_url_rule('/character/<int:char_id>', view_func=CharacterView.as_view('character_view'))
api_bp.add_url_rule('/top/<media_type>', view_func=TopView.as_view('top_view'))
api_bp.add_url_rule('/<media_type>/<int:mal_id>', view_func=DetailsView.as_view('details_view'))