export interface AlbumCoverRequest {
  artist_name: string;
  album_title: string;
  genre: string;
  include_parental: boolean;
  texture_overlay: boolean;
}

export interface AlbumCoverResponse {
  status: string;
  artist_name: string;
  album_title: string;
  genre: string;
  image_data: string;
  format: string;
}
