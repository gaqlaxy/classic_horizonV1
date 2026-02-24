export interface Destination {
  id: number;
  name: string;
  location: string;
  image: string;
  tags?: string[];
}

export interface Service {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image?: string;
}

export interface Testimonial {
  id: number;
  text: string;
  author: string;
  role: string;
  image: string;
  locationImage: string;
}
