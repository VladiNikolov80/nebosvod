// Снимки, видео и аудио от Wikimedia Commons с автор, лиценз и линк към източника.
const THUMB = 'https://thumb.wikimedia.org/wikipedia/commons/thumb';
const UPLOAD = 'https://upload.wikimedia.org/wikipedia/commons';

export const PHOTOS = {
  clouds: {
    src: `${THUMB}/a/ae/A_dip_in_the_road_in_F%C3%A4rlev.jpg/1280px-A_dip_in_the_road_in_F%C3%A4rlev.jpg`,
    alt: 'Купести облаци над селски път в слънчев ден',
    title: 'Купести облаци',
    author: 'W.carter',
    license: 'CC0 1.0',
    page: 'https://commons.wikimedia.org/wiki/File:A_dip_in_the_road_in_F%C3%A4rlev.jpg',
  },
  lightning: {
    src: `${THUMB}/8/82/Lightning_Pritzerbe_01_%28MK%29.jpg/1280px-Lightning_Pritzerbe_01_%28MK%29.jpg`,
    alt: 'Мълния, удряща земята по време на нощна буря',
    title: 'Мълния',
    author: 'Mathias Krumbholz',
    license: 'CC BY-SA 3.0',
    page: 'https://commons.wikimedia.org/wiki/File:Lightning_Pritzerbe_01_(MK).jpg',
  },
  rainbow: {
    src: `${THUMB}/a/ad/2013_Rainbow_over_Washfold.jpg/1280px-2013_Rainbow_over_Washfold.jpg`,
    alt: 'Дъга над зелени хълмове след дъжд',
    title: 'Дъга',
    author: 'Kreuzschnabel',
    license: 'CC BY-SA 3.0',
    page: 'https://commons.wikimedia.org/wiki/File:2013_Rainbow_over_Washfold.jpg',
  },
  snow: {
    src: `${THUMB}/7/75/Forest_road_Slavne_2017_G8.jpg/1280px-Forest_road_Slavne_2017_G8.jpg`,
    alt: 'Горски път, покрит със сняг',
    title: 'Снежна покривка',
    author: 'George Chernilevsky',
    license: 'Обществено достояние',
    page: 'https://commons.wikimedia.org/wiki/File:Forest_road_Slavne_2017_G8.jpg',
  },
  fog: {
    src: `${THUMB}/6/69/Desna_river_Vinn_meadow_2019_G01.jpg/1280px-Desna_river_Vinn_meadow_2019_G01.jpg`,
    alt: 'Утринна мъгла над ливада край река',
    title: 'Утринна мъгла',
    author: 'George Chernilevsky',
    license: 'Обществено достояние',
    page: 'https://commons.wikimedia.org/wiki/File:Desna_river_Vinn_meadow_2019_G01.jpg',
  },
};

export const VIDEO = {
  title: 'Движение на облаците (забързан кадър)',
  webm: `${UPLOAD}/transcoded/0/0d/Moving_clouds_timelapse_1152x694x10fps.ogv/Moving_clouds_timelapse_1152x694x10fps.ogv.480p.vp9.webm`,
  mov: `${UPLOAD}/transcoded/0/0d/Moving_clouds_timelapse_1152x694x10fps.ogv/Moving_clouds_timelapse_1152x694x10fps.ogv.360p.mpeg4.mov`,
  ogv: `${UPLOAD}/0/0d/Moving_clouds_timelapse_1152x694x10fps.ogv`,
  author: 'Stefan von Halenbach',
  license: 'Обществено достояние',
  page: 'https://commons.wikimedia.org/wiki/File:Moving_clouds_timelapse_1152x694x10fps.ogv',
};

export const AUDIO = [
  {
    title: 'Шум от слаб дъжд',
    mp3: `${UPLOAD}/transcoded/1/15/Sound_of_light_rainfall.ogg/Sound_of_light_rainfall.ogg.mp3`,
    ogg: `${UPLOAD}/1/15/Sound_of_light_rainfall.ogg`,
    author: 'Mijesty',
    license: 'CC BY-SA 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Sound_of_light_rainfall.ogg',
  },
  {
    title: 'Гръмотевица',
    mp3: `${UPLOAD}/transcoded/f/fa/Thunder_01.ogg/Thunder_01.ogg.mp3`,
    ogg: `${UPLOAD}/f/fa/Thunder_01.ogg`,
    author: 'Amuzujoe',
    license: 'CC BY-SA 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Thunder_01.ogg',
  },
];
