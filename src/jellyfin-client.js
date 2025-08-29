const axios = require('axios');

/**
 * Client for interacting with the Jellyfin API.
 * Provides methods to access and manipulate media items.
 * @class
 * @example
 * const client = new JellyfinClient('http://localhost:8096', 'API_KEY', 'USER_ID');
 * client.getUserItems().then(items => {
 *   console.log(items);
 * });
 * 
 */

class JellyfinClient {
  constructor(jellyfinBaseURL, apiKey, userId) {
    this.jellyfinBaseURL = jellyfinBaseURL;
    this.apiKey = apiKey;
    this.userId = userId;
    this.client = axios.create({
      baseURL: jellyfinBaseURL,
      headers: {
        'X-Emby-Token': apiKey,
        'Content-Type': 'application/json'
      }
    });
  }

  async getUserItems(options = {}) {
    try {
      const params = {
        userId: this.userId,
        Recursive: true,
        IncludeItemTypes: 'Movie,Series,Episode',
        Fields: 'MediaSources,Path,ProviderIds,Chapters,MediaStreams',
        ...options
      };

      const response = await this.client.get('/Items', { params });
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar items do usuário:', error.message);
      throw error;
    }
  }

  async getUserViews() {
    try {
      const response = await this.client.get(`/Users/${this.userId}/Views`);
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar views do usuário:', error.message);
      throw error;
    }
  }

  async getItem(itemId) {
    try {
      const response = await this.client.get(`/Items/${itemId}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar item:', error.message);
      throw error;
    }
  }

  async getUser() {
    try {
      const response = await this.client.get(`/Users/${this.userId}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar nome do usuário:', error.message);
      throw error;
    }
  }
}

module.exports = JellyfinClient;