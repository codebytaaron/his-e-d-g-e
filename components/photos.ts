const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const photos = {
  youngMen: { src: u('1528691333302-efdc8d4f969f'), alt: 'Two young men talking and laughing together outdoors' },
  family: { src: u('1758687127405-f45f90509902'), alt: 'A mother sitting on the couch, talking with her teenage son' },
  coaches: { src: u('1652318696037-8d34c4d2f378'), alt: 'A coach with a youth football team on the field' },
  doctor: { src: u('1739285388427-d6f85d12a8fc'), alt: 'A young man talking with a doctor at a desk' },
}
