const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const photos = {
  youngMan: { src: u('1739285388427-d6f85d12a8fc'), alt: 'A young man talking with his doctor' },
  family: { src: u('1758691462445-d03a94aa7656'), alt: 'A doctor checking a boy’s health while his mother looks on' },
  classroom: { src: u('1509062522246-3755977927d7'), alt: 'A teacher leading a classroom of students' },
  checkup: { src: u('1758691462123-8a17ae95d203'), alt: 'A doctor giving a patient a routine checkup' },
}
