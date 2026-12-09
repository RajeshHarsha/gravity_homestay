export interface PhotoCategory {
  id: string;
  title: string;
  folder: string;
  images: string[];
}

export const photoCategories: PhotoCategory[] = [
  {
    id: '2bhk',
    title: '2BHK',
    folder: '2BHK',
    images: [
      '/images/2BHK/img1.jpeg',
      '/images/2BHK/img2.jpeg',
      '/images/2BHK/img3.jpeg',
      '/images/2BHK/img5.jpeg',
      '/images/2BHK/img6.jpeg',
    ],
  },
  {
    id: 'deluxe',
    title: 'Deluxe Room',
    folder: 'DeluxeRoom',
    images: [
      '/images/DeluxeRoom/img1.jpeg',
      '/images/DeluxeRoom/img2.jpeg',
    ],
  },
  {
    id: 'executive',
    title: 'Executive Room',
    folder: 'ExecutiveRoom',
    images: [
      '/images/ExecutiveRoom/img1.jpeg',
      '/images/ExecutiveRoom/img2.jpeg',
      '/images/ExecutiveRoom/img3.jpeg',
    ],
  },
  {
    id: 'suite',
    title: 'Suite Room',
    folder: 'SuiteRoom',
    images: [
      '/images/SuiteRoom/img1.jpeg',
      '/images/SuiteRoom/img2.jpeg',
      '/images/SuiteRoom/img3.jpeg',
    ],
  },
  {
    id: 'facade',
    title: 'Facade and Front Office',
    folder: 'Forade and Front Office',
    images: [
      '/images/Forade and Front Office/img1.jpeg',
      '/images/Forade and Front Office/img2.jpeg',
      '/images/Forade and Front Office/img3.jpeg',
    ],
  },
  {
    id: 'kitchen',
    title: 'Kitchen and Dining',
    folder: 'KitchenandDining',
    images: [
      '/images/KitchenandDining/Kitchen.jpeg',
      '/images/KitchenandDining/Dining.jpeg',
    ],
  },
];
