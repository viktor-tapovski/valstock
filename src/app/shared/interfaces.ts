export interface Album {
    id: string;
    name: string;
    dateCreated: Date;
    images: Image[];
}

export interface ImageDetail {
    id: string;
    author: string;
    width: number;
    height: number;
    url: string | string[];
    download_url: string;
}

export interface Image {
    id: string;
    url: string | string[];
}
