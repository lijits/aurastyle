import ah1Img from '../assets/ah1.avif';
import ap1Img from '../assets/ap1.jpg';
import ap2Img from '../assets/ap2.jpg';
import au1Img from '../assets/au1.jpg';
import au2Img from '../assets/au2.jpg';
import brnImg from '../assets/brn.jpg';
import brnsrImg from '../assets/brnsr.jpg';
import pinkImg from '../assets/pink.jpg';
import pinkglImg from '../assets/pinkgl.jpg';

export const HUB_LOCATIONS = [
  { id: 'tvm', label: 'Trivandrum (695001)', eta: 'Same-Day / Next-Day Express' },
  { id: 'ekm', label: 'Kochi (682001)', eta: 'Next-Day Express' },
  { id: 'chn', label: 'Chennai (600001)', eta: 'Next-Day Express' },
  { id: 'blr', label: 'Bengaluru (560001)', eta: '2-Day Express' },
];

export const PRODUCTS = [
  {
    id: 1,
    category: 'Ethnic & Bridal',
    occasion: 'Wedding',
    badge: 'Bestseller',
    title: 'Embroidered Pink Net Lehenga',
    price: 18999,
    rating: '★★★★★',
    reviews: '(24)',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fitNote: 'True to size • Semi-stitched waist up to 42"',
    allowPartPayment: true,
    minDepositPercent: 30,
    nearHubs: ['tvm', 'ekm', 'chn'],
    pairedIds: [4, 5],
    images: {
      studio: pinkImg,
      realView: pinkglImg,
      fabricZoom: pinkImg,
    },
    fabricSpecs: {
      material: 'Soft Butterfly Net with Silk Lining',
      opacity: '100% Opaque (Double Satin Lined)',
      colorAccuracy: '98% True-to-Screen (Unedited Daylight)',
      care: 'Dry Clean Only',
    },
  },
  {
    id: 2,
    category: 'Ethnic & Bridal',
    occasion: 'Festival',
    badge: 'New',
    title: 'Chocolate Brown Floral Lehenga',
    price: 22500,
    rating: '★★★★☆',
    reviews: '(18)',
    sizes: ['S', 'M', 'L', 'XL'],
    fitNote: 'Structured blouse • Size up if between sizes',
    allowPartPayment: true,
    minDepositPercent: 30,
    nearHubs: ['tvm', 'blr'],
    pairedIds: [3, 5],
    images: {
      studio: brnImg,
      realView: brnsrImg,
      fabricZoom: brnImg,
    },
    fabricSpecs: {
      material: 'Raw Silk & Resham Threadwork',
      opacity: 'Fully Lined • Medium-Heavy Weight',
      colorAccuracy: '97% True-to-Screen',
      care: 'Dry Clean Only',
    },
  },
  {
    id: 3,
    category: 'Home & Kitchen',
    occasion: 'Daily',
    badge: 'Express',
    title: 'Tri-Ply Stainless Steel Cookware Set',
    price: 4599,
    rating: '★★★★★',
    reviews: '(38)',
    sizes: ['3-Pc Set'],
    fitNote: 'Induction & gas compatible • Heat-resistant handles',
    allowPartPayment: true,
    minDepositPercent: 30,
    nearHubs: ['tvm', 'ekm', 'chn', 'blr'],
    pairedIds: [4],
    images: {
      studio: au2Img,
      realView: au1Img,
      fabricZoom: au2Img,
    },
    fabricSpecs: {
      material: 'Food-Grade 304 Stainless Steel',
      opacity: 'Heavy Gauge • Tempered Glass Lid',
      colorAccuracy: '99% True-to-Screen (Unedited Studio)',
      care: 'Dishwasher Safe / Mild Sponge Wash',
    },
  },
  {
    id: 4,
    category: 'Home & Kitchen',
    occasion: 'Daily',
    badge: 'Popular',
    title: 'Everyday Utility Kitchen Essential',
    price: 1899,
    rating: '★★★★☆',
    reviews: '(21)',
    sizes: ['Standard'],
    fitNote: 'Compact counter footprint • Easy-grip finish',
    allowPartPayment: false,
    minDepositPercent: 100,
    nearHubs: ['tvm', 'ekm', 'blr'],
    pairedIds: [3],
    images: {
      studio: au1Img,
      realView: au2Img,
      fabricZoom: au1Img,
    },
    fabricSpecs: {
      material: 'Rust-Resistant Metal & Matte Finish',
      opacity: 'Solid Build • Stain Resistant',
      colorAccuracy: '98% True-to-Screen',
      care: 'Wipe Clean After Use',
    },
  },
  {
    id: 5,
    category: 'Appliances & Lifestyle',
    occasion: 'Daily',
    badge: 'Fast Moving',
    title: 'Smart Home Appliance Series I',
    price: 6499,
    rating: '★★★★★',
    reviews: '(29)',
    sizes: ['Standard'],
    fitNote: 'Energy-efficient motor • 1-year hub support',
    allowPartPayment: true,
    minDepositPercent: 30,
    nearHubs: ['tvm', 'chn', 'blr'],
    pairedIds: [6],
    images: {
      studio: ap1Img,
      realView: ap2Img,
      fabricZoom: ap1Img,
    },
    fabricSpecs: {
      material: 'High-Impact ABS Body & Copper Winding',
      opacity: 'ISI / Safety Tested Build',
      colorAccuracy: '98% True-to-Screen',
      care: 'Unplug Before Cleaning',
    },
  },
  {
    id: 6,
    category: 'Appliances & Lifestyle',
    occasion: 'Party',
    badge: 'New',
    title: 'Modern Living Essential Edition',
    price: 3499,
    rating: '★★★★☆',
    reviews: '(16)',
    sizes: ['Standard'],
    fitNote: 'Lightweight & portable • Ready for express dispatch',
    allowPartPayment: true,
    minDepositPercent: 30,
    nearHubs: ['tvm', 'ekm', 'chn', 'blr'],
    pairedIds: [5],
    images: {
      studio: ap2Img,
      realView: ah1Img,
      fabricZoom: ap2Img,
    },
    fabricSpecs: {
      material: 'Durable Matte Polymer & Alloy Trim',
      opacity: 'Precision Molded Finish',
      colorAccuracy: '97% True-to-Screen',
      care: 'Dry Microfiber Cloth',
    },
  },
];
export const FEATURED_ITEMS = PRODUCTS;
// Or, if you only want highlighted items:
// export const FEATURED_ITEMS = PRODUCTS.filter((item) => item.badge === 'Bestseller' || item.badge === 'New');