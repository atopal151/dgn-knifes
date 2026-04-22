import productImage1 from '../../images/Gemini_Generated_Image_7b358d7b358d7b35.png';
import productImage2 from '../../images/Gemini_Generated_Image_ih563gih563gih56.png';
import productImage3 from '../../images/Gemini_Generated_Image_jyep2ujyep2ujyep.png';
import productImage4 from '../../images/Gemini_Generated_Image_kaxhi4kaxhi4kaxh.png';
import productImage5 from '../../images/Gemini_Generated_Image_lqdgdhlqdgdhlqdg.png';
import productImage6 from '../../images/Gemini_Generated_Image_p81agpp81agpp81a.png';
import productImage7 from '../../images/Gemini_Generated_Image_sxmqwxsxmqwxsxmq.png';
import productImage8 from '../../images/Gemini_Generated_Image_yt4hneyt4hneyt4h.png';

const randomizedProductImages = [
  productImage4,
  productImage1,
  productImage7,
  productImage3,
  productImage8,
  productImage2,
  productImage6,
  productImage5,
];

const products = [
  {
    id: 1,
    nameKey: 'product1_name',
    descKey: 'product1_desc',
    category: 'mutfak',
    image: randomizedProductImages[0],
    material: 'Şam Çeliği',
    handleMaterial: 'Ceviz Ağacı',
    featured: true,
  },
  {
    id: 2,
    nameKey: 'product2_name',
    descKey: 'product2_desc',
    category: 'mutfak',
    image: randomizedProductImages[1],
    material: 'Karbon Çelik',
    handleMaterial: 'Meşe Ağacı',
    featured: false,
  },
  {
    id: 3,
    nameKey: 'product3_name',
    descKey: 'product3_desc',
    category: 'mutfak',
    image: randomizedProductImages[2],
    material: 'Paslanmaz Çelik',
    handleMaterial: 'Zeytin Ağacı',
    featured: false,
  },
  {
    id: 4,
    nameKey: 'product4_name',
    descKey: 'product4_desc',
    category: 'av',
    image: randomizedProductImages[3],
    material: 'Şam Çeliği',
    handleMaterial: 'Geyik Boynuzu',
    featured: true,
  },
  {
    id: 5,
    nameKey: 'product5_name',
    descKey: 'product5_desc',
    category: 'av',
    image: randomizedProductImages[4],
    material: 'Karbon Çelik',
    handleMaterial: 'Zeytin Ağacı',
    featured: false,
  },
  {
    id: 6,
    nameKey: 'product6_name',
    descKey: 'product6_desc',
    category: 'av',
    image: randomizedProductImages[5],
    material: 'Paslanmaz Çelik',
    handleMaterial: 'Meşe Ağacı',
    featured: false,
  },
  {
    id: 7,
    nameKey: 'product7_name',
    descKey: 'product7_desc',
    category: 'koleksiyon',
    image: randomizedProductImages[6],
    material: 'Şam Çeliği',
    handleMaterial: 'Altın İşlemeli Kemik',
    featured: true,
  },
  {
    id: 8,
    nameKey: 'product8_name',
    descKey: 'product8_desc',
    category: 'koleksiyon',
    image: randomizedProductImages[7],
    material: 'Şam Çeliği',
    handleMaterial: 'Pirinç Detaylı Ceviz',
    featured: false,
  },
];

export default products;
