export interface PhotoCategory {
  id: string;
  title: string;
  folder: string;
  images: string[];
}

const numbered = (folder: string, count: number) =>
  Array.from(
    { length: count },
    (_, i) => `/images/${folder}/img%20(${i + 1}).jpeg`
  );

export const photoCategories: PhotoCategory[] = [
  {
    id: '2bhk',
    title: '2BHK',
    folder: '2BHK',
    images: numbered('2BHK', 20),
  },
  {
    id: 'deluxe',
    title: 'Deluxe Room',
    folder: 'DeluxeRoom',
    images: numbered('DeluxeRoom', 11),
  },
  {
    id: 'executive',
    title: 'Executive Room',
    folder: 'ExecutiveRoom',
    images: numbered('ExecutiveRoom', 14),
  },
  {
    id: 'suite',
    title: 'Suite Room',
    folder: 'SuiteRoom',
    images: numbered('SuiteRoom', 13),
  },
  {
    id: 'facade',
    title: 'Facade and Front Office',
    folder: 'Forade and Front Office',
    images: [
      '/images/Forade%20and%20Front%20Office/img1.jpeg',
      '/images/Forade%20and%20Front%20Office/img2.jpeg',
      '/images/Forade%20and%20Front%20Office/img3.jpeg',
      '/images/Forade%20and%20Front%20Office/img4.jpeg',
      '/images/Forade%20and%20Front%20Office/img5.jpeg',
    ],
  },
  {
    id: 'kitchen',
    title: 'Kitchen and Dining',
    folder: 'KitchenandDining',
    images: [
      '/images/KitchenandDining/Kitchen.jpeg',
      '/images/KitchenandDining/Dining.jpeg',
      '/images/KitchenandDining/img3.jpeg',
    ],
  },
];
