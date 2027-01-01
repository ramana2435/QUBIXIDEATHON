export interface FacultyCoordinator {
  id: string;
  name: string;
  designation: string;
  imagePath: string;
  imageSlot: string;
}

export const facultyCoordinators: FacultyCoordinator[] = [
  {
    id: 'arulmozhi',
    name: 'Mrs. Arulmozhi',
    designation: 'Assistant Professor',
    imagePath: 'arulmozhi.jpg',
    imageSlot: 'ARULMOZHI_PHOTO_SLOT',
  },
  {
    id: 'mounika',
    name: 'Mrs. Mounika',
    designation: 'Assistant Professor',
    imagePath: 'mounika.jpg',
    imageSlot: 'MOUNIKA_PHOTO_SLOT',
  },
];
