import type { Metadata } from 'next';
import PhotosGallery from '@/components/PhotosGallery';

export const metadata: Metadata = {
  title: 'Photo Gallery',
  description: 'Browse and share photos of Gravity Homestays rooms, facade, kitchen and dining areas.',
};

export default function PhotosPage() {
  return <PhotosGallery />;
}
