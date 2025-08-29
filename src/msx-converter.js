class MSXConverter {
  constructor(jellyfinBaseUrl) {
    this.jellyfinBaseUrl = jellyfinBaseUrl;
  }

  convertToMSX(item) {
    return {
      type: 'movie',
      title: item.Name,
      playerLabel: item.Name,
      image: this.getImageUrl(item.Id, 'Primary', 600, 900),
      background: this.getImageUrl(item.Id, 'Primary', 600, 900),
      action: this.getStreamInfo(item),
    };
  }

  getImageUrl(itemId, imageType, width, height) {
    return `${this.jellyfinBaseUrl}/Items/${itemId}/Images/${imageType}?maxWidth=${width}&maxHeight=${height}&quality=90`;
  }

  getStreamInfo(item) {
    if (!item.MediaSources || item.MediaSources.length === 0) return null;

    return `video:${this.jellyfinBaseUrl}/Videos/${item.Id}/stream?static=true`;
  }
}

module.exports = MSXConverter;