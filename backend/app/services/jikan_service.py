from .base_service import ExternalApiService

class JikanService(ExternalApiService):
    BASE_URL = "https://api.jikan.moe/v4"

    def search(self, params):
        """
        search method inheriting from ExternalApiService
        Params is a dict with possible keys:
        - q: keyword
        - type: anime/manga
        - sort: score/popularity/year
        - genre: genre id
        """
        # 1. generate Cache Key
        key_parts = [f"{k}={v}" for k, v in sorted(params.items()) if v]
        cache_key = "search_" + "_".join(key_parts)

        # 2. generate URL
        media_type = params.get('type', 'anime')
        url = f"{self.BASE_URL}/{media_type}?sfw"
        
        # 3. create API params
        # here we map our params to Jikan API params
        api_params = {}
        if params.get('q'): api_params['q'] = params['q']
        if params.get('page'): api_params['page'] = params['page']
        if params.get('genre'): api_params['genres'] = params['genre']
        if params.get('rating'): api_params['rating'] = params['rating']
        
        # sort mapping
        sort = params.get('sort')
        if sort == 'score': 
            api_params['order_by'] = 'score'; api_params['sort'] = 'desc'
        elif sort == 'popularity': 
            api_params['order_by'] = 'members'; api_params['sort'] = 'desc'
        elif sort == 'year': 
            api_params['order_by'] = 'start_date'; api_params['sort'] = 'desc'
            
        # year filter
        if params.get('year'):
            api_params['start_date'] = f"{params['year']}-01-01"
            api_params['end_date'] = f"{params['year']}-12-31"

        # 4. fetch resource
        return self.fetch_resource(cache_key, url, params=api_params)

    def get_character(self, char_id):
        cache_key = f"char_full_{char_id}"
        url = f"{self.BASE_URL}/characters/{char_id}/full"
        return self.fetch_resource(cache_key, url)
    def get_top(self, media_type):
        if media_type not in ['anime', 'manga']:
            return {"error": "Invalid type"}, 400
            
        cache_key = f"top_{media_type}"
        url = f"{self.BASE_URL}/top/{media_type}?limit=5"
        return self.fetch_resource(cache_key, url)
    # media details
    def get_details(self, media_type, mal_id):
        cache_key = f"detail_{media_type}_{mal_id}"
        url = f"{self.BASE_URL}/{media_type}/{mal_id}"
        return self.fetch_resource(cache_key, url)