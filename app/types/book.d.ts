export interface ISizeBook {
  title: string;
  number: number;
}

export interface IImageBook {
  id: number;
  title: string;
  image3840: string;
  image1920: string;
  image1280: string;
  image1024: string;
  image768: string;
  image500: string;
}

export interface IAuthorBook {
  name: string;
  slug: string;
}

export interface IBook {
  slug: string;
  name: string;
  author: IAuthorBook;
  form: string;
  genre: string;
  // series?: string;
  // reward?: string;
  // yearWork: number;
  yearBook: number;
  publisher: string;
  // coverBookType: string;
  // sizeBook: ISizeBook[];
  // pageQuantity: number;
  // illustrator: string;
  image: IImageBook[];
  // healthBook: "Идеальное" | "Отличное" | "Хорошее" | "Удовлетворительное";
  // annotation: string;
  // timeEvent: string;
  // placeEvent: string;
  // notes: string;
  // filmVersion: string;
  // opinion: string;
  // readerAge: string;
}
