import { BrandDef } from '../brands';

export type BikeCategory = 'cruiser' | 'street' | 'track' | 'adventure';

export interface HeroSlideDef {
  name: string;
  hex: string;
  rgb: [number, number, number];
  imgUrl: string;
}

export interface BikeModel {
  id: string;
  name: string;
  subtitle: string;
  year: string;
  category: BikeCategory;
  meta: string;
  description: string;
  cc: string;
  price: string;
  heroBrand?: string;
  coverPhotoUrl?: string;
  heroSlides?: HeroSlideDef[];
  heroSpecs?: {
    engine: string;
    price: string;
    segment: string;
    output: string;
    origin: string;
    modelYear: string;
  };
}

const BRAND_LINEUPS: Record<string, Array<{
  name: string;
  cc: string;
  price: string;
  year: string;
  category: BikeCategory;
  power: string;
  desc: string;
  heroBrand?: string;
  coverPhotoUrl?: string;
  heroSlides?: HeroSlideDef[];
  heroSpecs?: BikeModel['heroSpecs'];
}>> = {
  'Royal Enfield': [
    {
      name: 'Bullet 350',
      cc: '349 cc',
      price: '₹1,66,981 – ₹2,11,250',
      year: '2026',
      category: 'cruiser',
      power: '20.2 bhp @ 6,100 rpm / 27 Nm @ 4,000 rpm',
      desc: 'Hand-painted Madras pinstripes and a cast-iron thump heritage reborn on the refined J-series platform.',
      heroBrand: 'Royal Enfield',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-bullet-350/0.png`,
      heroSlides: [
        { name: 'Military Black', hex: '#282C32', rgb: [40, 44, 50], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-bullet-350/0.png` },
        { name: 'Standard Maroon', hex: '#5D232A', rgb: [93, 35, 42], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-bullet-350/1.png` },
        { name: 'Standard Black', hex: '#2B2E33', rgb: [43, 46, 51], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-bullet-350/2.png` },
        { name: 'Black Gold', hex: '#4B4132', rgb: [75, 65, 50], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-bullet-350/3.png` },
      ],
      heroSpecs: {
        engine: '349 cc',
        price: '₹1,66,981 – ₹2,11,250',
        segment: 'Retro Classic / Roadster',
        output: '20.2 bhp @ 6,100 rpm / 27 Nm @ 4,000 rpm',
        origin: 'India (Royal Enfield)',
        modelYear: '2026',
      },
    },
    {
      name: 'Classic 350',
      cc: '349 cc',
      price: '₹1,89,000 – ₹2,26,000',
      year: '2026',
      category: 'cruiser',
      power: '20.2 bhp @ 6,100 rpm / 27 Nm @ 4,000 rpm',
      desc: 'Teardrop fuel tank, twin-downtube cradle frame, and timeless post-war British roadster proportions.',
      heroBrand: 'Royal Enfield',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-classic-350/0.png`,
      heroSlides: [
        { name: 'Redditch Red', hex: '#8F2929', rgb: [143, 41, 41], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-classic-350/0.png` },
        { name: 'Madras Red', hex: '#9E242B', rgb: [158, 36, 43], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-classic-350/1.png` },
        { name: 'Medallion Bronze', hex: '#6E513B', rgb: [110, 81, 59], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-classic-350/2.png` },
        { name: 'Commando Sand', hex: '#7A7652', rgb: [122, 118, 82], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-classic-350/3.png` },
        { name: 'Gun Grey', hex: '#52565E', rgb: [82, 86, 94], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-classic-350/4.png` },
        { name: 'Stealth Black', hex: '#282A2F', rgb: [40, 42, 47], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-classic-350/5.png` },
        { name: 'Heritage White', hex: '#7C828B', rgb: [124, 130, 139], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-classic-350/6.png` },
        { name: 'Emerald', hex: '#235340', rgb: [35, 83, 64], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-classic-350/7.png` },
        { name: 'Signals Marsh Grey', hex: '#6A7158', rgb: [106, 113, 88], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-classic-350/8.png` },
      ],
      heroSpecs: {
        engine: '349 cc',
        price: '₹1,89,000 – ₹2,26,000',
        segment: 'Modern Classic / Retro Roadster',
        output: '20.2 bhp @ 6,100 rpm / 27 Nm @ 4,000 rpm',
        origin: 'India',
        modelYear: '2026',
      },
    },
    {
      name: 'Hunter 350',
      cc: '349 cc',
      price: '₹1,37,640 – ₹1,70,000',
      year: '2026',
      category: 'street',
      power: '20.2 bhp @ 6,100 rpm / 27 Nm @ 4,000 rpm',
      desc: 'Compact wheelbase, 17-inch alloys, and flickable urban geometry tuned for crowded city corners.',
      heroBrand: 'Royal Enfield',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-hunter-350/0.png`,
      heroSlides: [
        { name: 'Dapper Lime', hex: '#434A3C', rgb: [67, 74, 60], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-hunter-350/0.png` },
        { name: 'Dapper Grey', hex: '#4E5158', rgb: [78, 81, 88], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-hunter-350/1.png` },
        { name: 'Tri-Tone Yellow', hex: '#B88924', rgb: [184, 137, 36], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-hunter-350/2.png` },
        { name: 'Factory Black', hex: '#282B30', rgb: [40, 43, 48], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-hunter-350/3.png` },
        { name: 'Rio White', hex: '#76828C', rgb: [118, 130, 140], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-hunter-350/4.png` },
        { name: 'Dapper White', hex: '#637680', rgb: [99, 118, 128], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-hunter-350/5.png` },
        { name: 'Dapper Silver', hex: '#5C616B', rgb: [92, 97, 107], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-hunter-350/6.png` },
        { name: 'Rebel Blue', hex: '#2D557C', rgb: [45, 85, 124], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-hunter-350/7.png` },
        { name: 'Factory Black Spoke', hex: '#38322E', rgb: [56, 50, 46], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-hunter-350/8.png` },
        { name: 'Rebel Red', hex: '#9E2A2B', rgb: [158, 42, 43], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-hunter-350/9.png` },
      ],
      heroSpecs: {
        engine: '349 cc',
        price: '₹1,37,640 – ₹1,70,000',
        segment: 'Roadster / Modern Classic',
        output: '20.2 bhp @ 6,100 rpm / 27 Nm @ 4,000 rpm',
        origin: 'India',
        modelYear: '2026',
      },
    },
    {
      name: 'Meteor 350',
      cc: '349.34 cc',
      price: '₹2,01,590 – ₹2,23,077',
      year: '2026',
      category: 'cruiser',
      power: '20.2 bhp @ 6,100 rpm / 27 Nm @ 4,000 rpm',
      desc: 'Low-slung highway cruiser with forward-set footpegs, Tripper navigation, and effortless midrange pull.',
      heroBrand: 'Royal Enfield',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-meteor-350/0.png`,
      heroSlides: [
        { name: 'Fireball Grey', hex: '#6F747C', rgb: [111, 116, 124], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-meteor-350/0.png` },
        { name: 'Fireball Yellow', hex: '#C4841D', rgb: [196, 132, 29], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-meteor-350/1.png` },
        { name: 'Stellar Grey', hex: '#6C7066', rgb: [108, 112, 102], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-meteor-350/2.png` },
        { name: 'Stellar Blue', hex: '#1F3D73', rgb: [31, 61, 115], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-meteor-350/3.png` },
        { name: 'Aurora Blue', hex: '#1B656F', rgb: [27, 101, 111], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-meteor-350/4.png` },
        { name: 'Aurora Red', hex: '#B82927', rgb: [184, 41, 39], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-meteor-350/5.png` },
        { name: 'Supernova Black', hex: '#343836', rgb: [52, 56, 54], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-meteor-350/6.png` },
      ],
      heroSpecs: {
        engine: '349.34 cc',
        price: '₹2,01,590 – ₹2,23,077',
        segment: 'Cruiser / Modern Classic',
        output: '20.2 bhp @ 6,100 rpm / 27 Nm @ 4,000 rpm',
        origin: 'India',
        modelYear: '2026',
      },
    },
    { name: 'Scram 411', cc: '411 CC Single', price: '₹2,06,000', year: '2022', category: 'adventure', power: '24.3 bhp', desc: 'Stripped-back urban scrambler with long-travel forks and steel bash plate for broken tarmac.' },
    {
      name: 'Himalayan 450',
      cc: '452 cc',
      price: '₹3,08,029 – ₹3,39,564',
      year: '2026',
      category: 'adventure',
      power: '40.02 PS @ 8,000 rpm / 40 Nm @ 5,500 rpm',
      desc: 'Liquid-cooled Sherpa 450 powerhouse with USD Showa forks built for Ladakh passes and rocky trails.',
      heroBrand: 'Royal Enfield',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-450/0.png`,
      heroSlides: [
        { name: 'Kaza Brown', hex: '#7D7B73', rgb: [125, 123, 115], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-450/0.png` },
        { name: 'Slate Poppy Blue', hex: '#4B5B6E', rgb: [75, 91, 110], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-450/1.png` },
        { name: 'Slate Himalayan Salt', hex: '#6E5050', rgb: [110, 80, 80], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-450/2.png` },
        { name: 'Kamet White', hex: '#777B7A', rgb: [119, 123, 122], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-450/3.png` },
        { name: 'Hanle Black', hex: '#38342A', rgb: [56, 52, 42], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-450/4.png` },
        { name: 'Mana Black', hex: '#32353A', rgb: [50, 53, 58], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-450/5.png` },
      ],
      heroSpecs: {
        engine: '452 cc',
        price: '₹3,08,029 – ₹3,39,564',
        segment: 'Adventure Tourer / ADV',
        output: '40.02 PS @ 8,000 rpm / 40 Nm @ 5,500 rpm',
        origin: 'India',
        modelYear: '2026',
      },
    },
    {
      name: 'Himalayan 440',
      cc: '443 cc',
      price: '₹2,29,000',
      year: '2026',
      category: 'adventure',
      power: '25.4 bhp @ 6,250 rpm / 34 Nm @ 4,000 rpm',
      desc: 'Rugged air-oil-cooled long-stroke adventure tourer with steel jerry-can guards, high windscreen, and 21-inch front wheel.',
      heroBrand: 'Royal Enfield',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-440/0.png`,
      heroSlides: [
        { name: 'Mustang Brown', hex: '#524B47', rgb: [82, 75, 71], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-440/0.png` },
        { name: 'Pine Green', hex: '#2F523B', rgb: [47, 82, 59], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-440/1.png` },
        { name: 'Granite Black', hex: '#34373D', rgb: [52, 55, 61], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-440/2.png` },
      ],
      heroSpecs: {
        engine: '443 cc',
        price: '₹2,29,000',
        segment: 'Adventure Tourer',
        output: '25.4 bhp @ 6,250 rpm / 34 Nm @ 4,000 rpm',
        origin: 'India',
        modelYear: '2026',
      },
    },
    {
      name: 'Himalayan 440',
      cc: '443 cc',
      price: '₹2,29,000',
      year: '2026',
      category: 'adventure',
      power: '25.4 bhp @ 6,250 rpm / 34 Nm @ 4,000 rpm',
      desc: 'Rugged air-oil-cooled long-stroke adventure tourer with steel jerry-can guards, high windscreen, and 21-inch front wheel.',
      heroBrand: 'Royal Enfield',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-440/0.png`,
      heroSlides: [
        { name: 'Mustang Brown', hex: '#524B47', rgb: [82, 75, 71], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-440/0.png` },
        { name: 'Pine Green', hex: '#2F523B', rgb: [47, 82, 59], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-440/1.png` },
        { name: 'Granite Black', hex: '#34373D', rgb: [52, 55, 61], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-440/2.png` },
      ],
      heroSpecs: {
        engine: '443 cc',
        price: '₹2,29,000',
        segment: 'Adventure Tourer',
        output: '25.4 bhp @ 6,250 rpm / 34 Nm @ 4,000 rpm',
        origin: 'India',
        modelYear: '2026',
      },
    },
    {
      name: 'Himalayan 450',
      cc: '452 cc',
      price: '₹3,08,029 – ₹3,39,564',
      year: '2026',
      category: 'adventure',
      power: '40.02 PS @ 8,000 rpm / 40 Nm @ 5,500 rpm',
      desc: 'Liquid-cooled Sherpa 450 powerhouse with USD Showa forks built for Ladakh passes and rocky trails.',
      heroBrand: 'Royal Enfield',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-450/0.png`,
      heroSlides: [
        { name: 'Kaza Brown', hex: '#7D7B73', rgb: [125, 123, 115], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-450/0.png` },
        { name: 'Slate Poppy Blue', hex: '#4B5B6E', rgb: [75, 91, 110], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-450/1.png` },
        { name: 'Slate Himalayan Salt', hex: '#6E5050', rgb: [110, 80, 80], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-450/2.png` },
        { name: 'Kamet White', hex: '#777B7A', rgb: [119, 123, 122], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-450/3.png` },
        { name: 'Hanle Black', hex: '#38342A', rgb: [56, 52, 42], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-450/4.png` },
        { name: 'Mana Black', hex: '#32353A', rgb: [50, 53, 58], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-himalayan-450/5.png` },
      ],
      heroSpecs: {
        engine: '452 cc',
        price: '₹3,08,029 – ₹3,39,564',
        segment: 'Adventure Tourer / ADV',
        output: '40.02 PS @ 8,000 rpm / 40 Nm @ 5,500 rpm',
        origin: 'India',
        modelYear: '2026',
      },
    },
    {
      name: 'Guerrilla 450',
      cc: '452 cc',
      price: '₹2,49,194 – ₹2,72,479',
      year: '2026',
      category: 'street',
      power: '40.02 PS @ 8,000 rpm / 40 Nm @ 5,500 rpm',
      desc: 'Punchy roadster chassis packing the liquid-cooled 450 engine with wide 160-section rear rubber.',
      heroBrand: 'Royal Enfield',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-guerrilla-450/0.png`,
      heroSlides: [
        { name: 'Brava Blue', hex: '#2A6394', rgb: [42, 99, 148], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-guerrilla-450/0.png` },
        { name: 'Peix Bronze', hex: '#635B54', rgb: [99, 91, 84], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-guerrilla-450/1.png` },
        { name: 'Smoke Silver', hex: '#6F747A', rgb: [111, 116, 122], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-guerrilla-450/2.png` },
        { name: 'Shadow Ash', hex: '#505652', rgb: [80, 86, 82], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-guerrilla-450/3.png` },
        { name: 'Metallic Blue', hex: '#1E436E', rgb: [30, 67, 110], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-guerrilla-450/4.png` },
        { name: 'Teal Lime', hex: '#1F5C58', rgb: [31, 92, 88], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-guerrilla-450/5.png` },
        { name: 'Flame Red', hex: '#B3262A', rgb: [179, 38, 42], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-guerrilla-450/6.png` },
        { name: 'Playa Black', hex: '#383A40', rgb: [56, 58, 64], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-guerrilla-450/7.png` },
      ],
      heroSpecs: {
        engine: '452 cc',
        price: '₹2,49,194 – ₹2,72,479',
        segment: 'Roadster / Street Naked',
        output: '40.02 PS @ 8,000 rpm / 40 Nm @ 5,500 rpm',
        origin: 'India',
        modelYear: '2026',
      },
    },
    {
      name: 'Interceptor 650',
      cc: '648cc Parallel-Twin',
      price: '₹3,37,909 – ₹3,69,137 (Chennai)',
      year: '2026',
      category: 'street',
      power: '47 PS @ 7,250 rpm / 52 Nm @ 5,150 rpm',
      desc: '270-degree crank parallel-twin roadster with chrome twin exhausts and silky highway roll-on.',
      heroBrand: 'Royal Enfield',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-interceptor-650/0.png`,
      heroSlides: [
        { name: 'Cali Green', hex: '#2B4E3E', rgb: [43, 78, 62], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-interceptor-650/0.png` },
        { name: 'Canyon Red', hex: '#9E2B2A', rgb: [158, 43, 42], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-interceptor-650/1.png` },
        { name: 'Mark 2', hex: '#636870', rgb: [99, 104, 112], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-interceptor-650/2.png` },
      ],
      heroSpecs: {
        engine: '648cc Parallel-Twin',
        price: '₹3,37,909 – ₹3,69,137 (Chennai)',
        segment: 'Roadster / Modern Classic',
        output: '47 PS @ 7,250 rpm / 52 Nm @ 5,150 rpm',
        origin: 'India',
        modelYear: '2026',
      },
    },
    {
      name: 'Continental GT 650',
      cc: '648 cc',
      price: '₹3,58,427 – ₹3,88,000',
      year: '2026',
      category: 'track',
      power: '47 bhp @ 7,150 rpm / 52.3 Nm @ 5,250 rpm',
      desc: 'Clip-on bars, sculpted knee recesses, and rear-set pegs delivering authentic 1960s café racer posture.',
      heroBrand: 'Royal Enfield',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-continental-gt-650/0.png`,
      heroSlides: [
        { name: 'Mr Clean', hex: '#5D636B', rgb: [93, 99, 107], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-continental-gt-650/0.png` },
        { name: 'British Racing Green', hex: '#1F4934', rgb: [31, 73, 52], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-continental-gt-650/1.png` },
        { name: 'Rocker Red', hex: '#B02527', rgb: [176, 37, 39], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-continental-gt-650/2.png` },
        { name: 'Apex Grey', hex: '#6F737A', rgb: [111, 115, 122], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-continental-gt-650/3.png` },
      ],
      heroSpecs: {
        engine: '648 cc',
        price: '₹3,58,427 – ₹3,88,000',
        segment: 'Café Racer / Sport Classic',
        output: '47 bhp @ 7,150 rpm / 52.3 Nm @ 5,250 rpm',
        origin: 'India',
        modelYear: '2026',
      },
    },
    {
      name: 'Super Meteor 650',
      cc: '648cc Parallel-Twin',
      price: '₹4,05,988 – ₹4,39,960 (Chennai)',
      year: '2026',
      category: 'cruiser',
      power: '47 PS @ 7,250 rpm / 52.3 Nm @ 5,650 rpm',
      desc: 'Flagship highway cruiser with USD forks, LED headlamp, and planted long-distance poise.',
      heroBrand: 'Royal Enfield',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-super-meteor-650/0.png`,
      heroSlides: [
        { name: 'Astral Green', hex: '#2F3F36', rgb: [47, 63, 54], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-super-meteor-650/0.png` },
        { name: 'Celestial Blue', hex: '#2D4866', rgb: [45, 72, 102], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-super-meteor-650/1.png` },
        { name: 'Celestial Red', hex: '#8F292E', rgb: [143, 41, 46], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-super-meteor-650/2.png` },
        { name: 'Astral Black', hex: '#282C32', rgb: [40, 44, 50], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-super-meteor-650/3.png` },
        { name: 'Interstellar Grey', hex: '#5D666D', rgb: [93, 102, 109], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-super-meteor-650/4.png` },
      ],
      heroSpecs: {
        engine: '648cc Parallel-Twin',
        price: '₹4,05,988 – ₹4,39,960 (Chennai)',
        segment: 'Cruiser / Highway Tourer',
        output: '47 PS @ 7,250 rpm / 52.3 Nm @ 5,650 rpm',
        origin: 'India',
        modelYear: '2026',
      },
    },
    {
      name: 'Shotgun 650',
      cc: '648cc Parallel-Twin',
      price: '₹4,01,002 – ₹4,16,139 (Chennai)',
      year: '2026',
      category: 'cruiser',
      power: '47 PS @ 7,250 rpm / 52.3 Nm @ 5,650 rpm',
      desc: 'Modular factory-custom bobber that converts from solo-seat streetfighter to pillion tourer in minutes.',
      heroBrand: 'Royal Enfield',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-shotgun-650/0.png`,
      heroSlides: [
        { name: 'Plasma Blue', hex: '#234C63', rgb: [35, 76, 99], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-shotgun-650/0.png` },
        { name: 'Green Drill', hex: '#4B533F', rgb: [75, 83, 63], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-shotgun-650/1.png` },
        { name: 'Sheet Metal Grey', hex: '#34383E', rgb: [52, 56, 62], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-shotgun-650/2.png` },
        { name: 'Stencil White', hex: '#6F757C', rgb: [111, 117, 124], imgUrl: `${import.meta.env.BASE_URL}bikes/royal-enfield-shotgun-650/3.png` },
      ],
      heroSpecs: {
        engine: '648cc Parallel-Twin',
        price: '₹4,01,002 – ₹4,16,139 (Chennai)',
        segment: 'Factory Custom / Bobber',
        output: '47 PS @ 7,250 rpm / 52.3 Nm @ 5,650 rpm',
        origin: 'India',
        modelYear: '2026',
      },
    },
    { name: 'Bear 650', cc: '648 CC Twin', price: '₹3,39,000', year: '2024', category: 'adventure', power: '47.0 bhp', desc: 'Two-into-one scrambler exhaust, 19-inch front wheel, and 56.5 Nm of gravel-shredding twin torque.' },
  ],
  'Bajaj Auto': [
    { name: 'Pulsar 150', cc: '149.5 CC DTS-i', price: '₹1,14,000', year: '2001', category: 'street', power: '14.0 bhp', desc: 'The original Indian streetfighter icon with wolf-eyed headlamp and unmistakable muscular tank shrouds.' },
    { name: 'Pulsar N160', cc: '164.8 CC Oil-Cooled', price: '₹1,33,000', year: '2022', category: 'street', power: '16.0 bhp', desc: 'Dual-channel ABS, bi-functional LED projector, and razor-crisp exhaust note for daily street carving.' },
    { name: 'Pulsar NS200', cc: '199.5 CC Liquid', price: '₹1,57,000', year: '2012', category: 'street', power: '24.5 bhp', desc: 'Perimeter frame agility paired with triple-spark high-revving liquid-cooled performance.' },
    { name: 'Pulsar RS200', cc: '199.5 CC Liquid', price: '₹1,74,000', year: '2015', category: 'track', power: '24.5 bhp', desc: 'Full-faired track-inspired sportbike with twin projector lamps and high-speed wind protection.' },
    { name: 'Pulsar N250', cc: '249 CC Oil-Cooled', price: '₹1,51,000', year: '2021', category: 'street', power: '24.5 bhp', desc: 'Torque-rich quarter-litre street naked with assist-and-slipper clutch and USD forks.' },
    { name: 'Pulsar F250', cc: '249 CC Oil-Cooled', price: '₹1,51,000', year: '2021', category: 'track', power: '24.5 bhp', desc: 'Semi-faired sport tourer blending upright comfort with quarter-litre highway authority.' },
    { name: 'Avenger Cruise 220', cc: '220 CC Oil-Cooled', price: '₹1,45,000', year: '2015', category: 'cruiser', power: '19.0 bhp', desc: 'Classic chrome-trimmed highway cruiser with tall windscreen and relaxed armchair ergonomics.' },
    { name: 'Avenger Street 160', cc: '160 CC Air-Cooled', price: '₹1,18,000', year: '2019', category: 'cruiser', power: '15.0 bhp', desc: 'Blacked-out low-rider urban cruiser with alloy wheels and effortless low-seat confidence.' },
    { name: 'Dominar 250', cc: '248.8 CC DOHC', price: '₹1,84,000', year: '2020', category: 'adventure', power: '27.0 bhp', desc: 'Beam-type perimeter tourer engineered for cross-state endurance with twin-barrel exhaust.' },
    { name: 'Dominar 400', cc: '373.3 CC DOHC', price: '₹2,31,000', year: '2016', category: 'adventure', power: '40.0 bhp', desc: 'Factory-fitted touring kit, 43mm USD forks, and 40 bhp of relentless highway overtaking punch.' },
    { name: 'Pulsar NS400Z', cc: '373 CC DOHC', price: '₹1,85,000', year: '2024', category: 'track', power: '40.0 bhp', desc: 'Ride-by-wire throttle, four ride modes, and traction control in Bajaj’s sharpest streetfighter yet.' },
    { name: 'Freedom 125 NG', cc: '125 CC Bi-Fuel', price: '₹95,000', year: '2024', category: 'street', power: '9.5 bhp', desc: 'World’s first CNG-petrol commuter motorcycle with trellis frame and monoshock poise.' },
  ],
  'Jawa Yezdi': [
    {
      name: '42 Bobber',
      cc: '334 cc',
      price: '₹2,08,942 – ₹2,19,942',
      year: '2026',
      category: 'cruiser',
      power: '29.9 PS @ 7,500 rpm / 30 Nm @ 5,500 rpm',
      desc: 'Low-slung factory-custom solo bobber with chopped fenders, bar-end mirrors, and All Stars Edition liveries.',
      heroBrand: 'Jawa',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/jawa-42-bobber/0.png`,
      heroSlides: [
        { name: 'Mystic Copper', hex: '#7A4330', rgb: [122, 67, 48], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-42-bobber/0.png` },
        { name: 'Jasper Red', hex: '#8E232B', rgb: [142, 35, 43], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-42-bobber/1.png` },
        { name: 'Shadow Black', hex: '#3B3E45', rgb: [59, 62, 69], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-42-bobber/2.png` },
        { name: 'Silver Knight', hex: '#3B578C', rgb: [59, 87, 140], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-42-bobber/3.png` },
        { name: 'Black Mirror', hex: '#2B2F36', rgb: [43, 47, 54], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-42-bobber/4.png` },
      ],
      heroSpecs: {
        engine: '334 cc',
        price: '₹2,08,942 – ₹2,19,942',
        segment: 'Cruiser / Bobber',
        output: '29.9 PS @ 7,500 rpm / 30 Nm @ 5,500 rpm',
        origin: 'India (Classic Legends) · Czechoslovakia',
        modelYear: '2026 (All Stars Edition)',
      },
    },
    {
      name: 'All Stars 42',
      cc: '294.72 cc',
      price: '₹1,85,000 onwards',
      year: '2026',
      category: 'street',
      power: '27.3 PS / 26.8 Nm',
      desc: 'Modern classic roadster with All Stars tank emblems, bar-end mirrors, and refined 294.72 cc liquid-cooled punch.',
      heroBrand: 'Jawa',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/jawa-all-stars-42/0.png`,
      heroSlides: [
        { name: 'Ivory', hex: '#8B8370', rgb: [139, 131, 112], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-all-stars-42/0.png` },
        { name: 'Nebula Blue', hex: '#2B3E6B', rgb: [43, 62, 107], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-all-stars-42/1.png` },
        { name: 'Battle Green', hex: '#4D5D38', rgb: [77, 93, 56], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-all-stars-42/2.png` },
        { name: 'Moss Grey', hex: '#5D635B', rgb: [93, 99, 91], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-all-stars-42/3.png` },
        { name: 'All Stars Black', hex: '#2B2D32', rgb: [43, 45, 50], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-all-stars-42/4.png` },
      ],
      heroSpecs: {
        engine: '294.72 cc',
        price: '₹1,85,000 onwards',
        segment: 'Modern Classic / Roadster',
        output: '27.3 PS / 26.8 Nm',
        origin: 'India',
        modelYear: '2026',
      },
    },
    {
      name: '42 FJ',
      cc: '334 cc',
      price: '₹2,01,942 – ₹2,15,942',
      year: '2026',
      category: 'street',
      power: '29.17 PS @ 7,500 rpm / 29.62 Nm @ 6,000 rpm',
      desc: 'Neo-classic roadster with brushed-aluminium tank cladding, upswept exhaust, and 334 cc Alpha 2 performance.',
      heroBrand: 'Jawa',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/jawa-42-fj/0.png`,
      heroSlides: [
        { name: 'Red Silver', hex: '#8E232B', rgb: [142, 35, 43], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-42-fj/0.png` },
        { name: 'Aurora Green', hex: '#3D5241', rgb: [61, 82, 65], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-42-fj/1.png` },
        { name: 'Nebula Blue', hex: '#2B426B', rgb: [43, 66, 107], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-42-fj/2.png` },
        { name: 'Matte Black', hex: '#2B2D32', rgb: [43, 45, 50], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-42-fj/3.png` },
        { name: 'Matte Black Red Clad', hex: '#6E2424', rgb: [110, 36, 36], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-42-fj/4.png` },
        { name: 'Chrome', hex: '#474C54', rgb: [71, 76, 84], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-42-fj/5.png` },
      ],
      heroSpecs: {
        engine: '334 cc',
        price: '₹2,01,942 – ₹2,15,942',
        segment: 'Neo-Classic Roadster',
        output: '29.17 PS @ 7,500 rpm / 29.62 Nm @ 6,000 rpm',
        origin: 'India',
        modelYear: '2026 (All Stars Edition)',
      },
    },
    {
      name: 'Perak',
      cc: '334 cc',
      price: '₹2,21,819',
      year: '2026',
      category: 'cruiser',
      power: '30.2 bhp / 32.74 Nm',
      desc: 'Stealth matte-black factory bobber with floating tan leather saddle, bar-end mirrors, and 334 cc torque.',
      heroBrand: 'Jawa',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/jawa-perak/0.png`,
      heroSlides: [
        { name: 'Stealth', hex: '#2B2D32', rgb: [43, 45, 50], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-perak/0.png` },
      ],
      heroSpecs: {
        engine: '334 cc',
        price: '₹2,21,819',
        segment: 'Bobber / Cruiser',
        output: '30.2 bhp / 32.74 Nm',
        origin: 'India (Classic Legends)',
        modelYear: '2026',
      },
    },
    {
      name: '350',
      cc: '334 cc',
      price: '₹1,84,465 – ₹2,21,481',
      year: '2026',
      category: 'cruiser',
      power: '22.26 bhp / 28.1 Nm',
      desc: 'Timeless Czech-inspired modern classic roadster with twin chrome peashooter exhausts and 334 cc torque.',
      heroBrand: 'Jawa',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/jawa-350/0.png`,
      heroSlides: [
        { name: 'White', hex: '#7A7D82', rgb: [122, 125, 130], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-350/0.png` },
        { name: 'Obsidian Green', hex: '#4B524C', rgb: [75, 82, 76], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-350/1.png` },
        { name: 'Obsidian Grey', hex: '#494E54', rgb: [73, 78, 84], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-350/2.png` },
        { name: 'Maroon', hex: '#78222C', rgb: [120, 34, 44], imgUrl: `${import.meta.env.BASE_URL}bikes/jawa-350/3.png` },
      ],
      heroSpecs: {
        engine: '334 cc',
        price: '₹1,84,465 – ₹2,21,481',
        segment: 'Modern Classic / Roadster',
        output: '22.26 bhp / 28.1 Nm',
        origin: 'India (Classic Legends); originally Czech brand',
        modelYear: '2026',
      },
    },
    {
      name: 'Roadster',
      cc: '334 cc',
      price: '₹2,01,928 – ₹2,14,149',
      year: '2026',
      category: 'cruiser',
      power: '28.7 bhp / 30 Nm @ 6,000 rpm',
      desc: 'Muscular Yezdi roadster with dual-cradle chassis, bar-end mirrors, and 334 cc highway-ready torque.',
      heroBrand: 'Yezdi',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/yezdi-roadster/0.png`,
      heroSlides: [
        { name: 'Shadow Black', hex: '#2B2D32', rgb: [43, 45, 50], imgUrl: `${import.meta.env.BASE_URL}bikes/yezdi-roadster/0.png` },
        { name: 'Smoke Grey', hex: '#4D5055', rgb: [77, 80, 85], imgUrl: `${import.meta.env.BASE_URL}bikes/yezdi-roadster/1.png` },
        { name: 'Sharkskin Blue', hex: '#4C7287', rgb: [76, 114, 135], imgUrl: `${import.meta.env.BASE_URL}bikes/yezdi-roadster/2.png` },
        { name: 'Red Wolf', hex: '#782329', rgb: [120, 35, 41], imgUrl: `${import.meta.env.BASE_URL}bikes/yezdi-roadster/3.png` },
        { name: 'Hunter Green', hex: '#314836', rgb: [49, 72, 54], imgUrl: `${import.meta.env.BASE_URL}bikes/yezdi-roadster/4.png` },
      ],
      heroSpecs: {
        engine: '334 cc',
        price: '₹2,01,928 – ₹2,14,149',
        segment: 'Roadster / Modern Classic',
        output: '28.7 bhp / 30 Nm @ 6,000 rpm',
        origin: 'India',
        modelYear: '2026',
      },
    },
    {
      name: 'Adventure',
      cc: '334 cc',
      price: '₹2,08,102 – ₹2,35,147',
      year: '2026',
      category: 'adventure',
      power: '29.6 PS / 29.8 Nm',
      desc: 'Long-travel rally tourer with tank cages, tall windscreen, and 334 cc Alpha 2 torque for Himalayan trails.',
      heroBrand: 'Yezdi',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/yezdi-adventure/0.png`,
      heroSlides: [
        { name: 'Glacier Blue', hex: '#304B78', rgb: [48, 75, 120], imgUrl: `${import.meta.env.BASE_URL}bikes/yezdi-adventure/0.png` },
        { name: 'Glacier White', hex: '#6E737B', rgb: [110, 115, 123], imgUrl: `${import.meta.env.BASE_URL}bikes/yezdi-adventure/1.png` },
        { name: 'Tornado Black', hex: '#2B2D32', rgb: [43, 45, 50], imgUrl: `${import.meta.env.BASE_URL}bikes/yezdi-adventure/2.png` },
        { name: 'Wolf Grey', hex: '#A67C2E', rgb: [166, 124, 46], imgUrl: `${import.meta.env.BASE_URL}bikes/yezdi-adventure/3.png` },
      ],
      heroSpecs: {
        engine: '334 cc',
        price: '₹2,08,102 – ₹2,35,147',
        segment: 'Adventure Tourer',
        output: '29.6 PS / 29.8 Nm',
        origin: 'India (Classic Legends); originally Czech brand',
        modelYear: '2026',
      },
    },
    {
      name: 'Scrambler 350',
      cc: '334 cc',
      price: '₹1,99,950 – ₹2,08,950',
      year: '2026',
      category: 'adventure',
      power: '30 PS @ 8,100 rpm / 30 Nm @ 6,750 rpm',
      desc: 'High-beak dual-purpose scrambler with twin upswept exhausts, ribbed seat, and 334 cc punch.',
      heroBrand: 'Yezdi',
      coverPhotoUrl: `${import.meta.env.BASE_URL}bikes/yezdi-scrambler-350/0.png`,
      heroSlides: [
        { name: 'Yelling Yellow', hex: '#B88422', rgb: [184, 132, 34], imgUrl: `${import.meta.env.BASE_URL}bikes/yezdi-scrambler-350/0.png` },
        { name: 'Rogue Red', hex: '#9E282E', rgb: [158, 40, 46], imgUrl: `${import.meta.env.BASE_URL}bikes/yezdi-scrambler-350/1.png` },
        { name: 'Midnight Black Gold', hex: '#35383F', rgb: [53, 56, 63], imgUrl: `${import.meta.env.BASE_URL}bikes/yezdi-scrambler-350/2.png` },
        { name: 'Rally Blue', hex: '#28467A', rgb: [40, 70, 122], imgUrl: `${import.meta.env.BASE_URL}bikes/yezdi-scrambler-350/3.png` },
        { name: 'Silver', hex: '#6E737B', rgb: [110, 115, 123], imgUrl: `${import.meta.env.BASE_URL}bikes/yezdi-scrambler-350/4.png` },
      ],
      heroSpecs: {
        engine: '334 cc',
        price: '₹1,99,950 – ₹2,08,950',
        segment: 'Scrambler',
        output: '30 PS @ 8,100 rpm / 30 Nm @ 6,750 rpm',
        origin: 'India (Classic Legends); originally Czech brand',
        modelYear: '2026',
      },
    },
  ],
};

const CATEGORIES: BikeCategory[] = ['cruiser', 'street', 'track', 'adventure'];

export function getBrandModels(brand: BrandDef): BikeModel[] {
  const custom = BRAND_LINEUPS[brand.brand];
  if (custom) {
    return custom.map((item, idx) => ({
      id: `${brand.i}-${idx}`,
      name: item.name,
      subtitle: `${item.cc} · ${item.price}`,
      year: item.year,
      category: item.category,
      meta: `${item.year} / ${item.cc.toUpperCase()} / ${item.power.toUpperCase()}`,
      description: item.desc,
      cc: item.cc,
      price: item.price,
      heroBrand: item.heroBrand,
      coverPhotoUrl: item.coverPhotoUrl,
      heroSlides: item.heroSlides,
      heroSpecs: item.heroSpecs,
    }));
  }

  const baseNames = brand.flagship.split('&').map((s) => s.trim());
  const primary = baseNames[0] || `${brand.brand} Flagship`;
  const secondary = baseNames[1] || `${brand.brand} Sport`;

  const suffixes = [
    { suffix: 'Standard', cat: 'street' as BikeCategory, yr: '2021', mult: 0.92 },
    { suffix: 'Heritage', cat: 'cruiser' as BikeCategory, yr: '2020', mult: 0.98 },
    { suffix: 'R Edition', cat: 'track' as BikeCategory, yr: '2023', mult: 1.08 },
    { suffix: 'Scrambler', cat: 'adventure' as BikeCategory, yr: '2022', mult: 1.05 },
    { suffix: 'Dark Edition', cat: 'street' as BikeCategory, yr: '2024', mult: 1.03 },
    { suffix: 'Tourer', cat: 'adventure' as BikeCategory, yr: '2023', mult: 1.12 },
    { suffix: 'Pro Spec', cat: 'track' as BikeCategory, yr: '2024', mult: 1.18 },
    { suffix: 'Custom', cat: 'cruiser' as BikeCategory, yr: '2021', mult: 1.06 },
    { suffix: 'GT', cat: 'adventure' as BikeCategory, yr: '2024', mult: 1.22 },
    { suffix: 'RS', cat: 'track' as BikeCategory, yr: '2024', mult: 1.25 },
    { suffix: 'Chrono', cat: 'cruiser' as BikeCategory, yr: '2022', mult: 1.1 },
    { suffix: 'Factory Apex', cat: 'track' as BikeCategory, yr: '2025', mult: 1.32 },
  ];

  return suffixes.map((s, idx) => {
    const baseModel = idx % 2 === 0 ? primary : secondary;
    const priceNum = Math.round((brand.priceInr * s.mult) / 1000) * 1000;
    const priceStr = `₹${priceNum.toLocaleString('en-IN')}`;
    const cat = s.cat || CATEGORIES[idx % 4];
    return {
      id: `${brand.i}-${idx}`,
      name: `${baseModel} ${s.suffix}`,
      subtitle: `${brand.cc} · ${priceStr}`,
      year: s.yr,
      category: cat,
      meta: `${s.yr} / ${brand.cc} / ${brand.origin.toUpperCase()}`,
      description: `${brand.desc}. Configured in the ${s.suffix} trim for Indian highways and twisties.`,
      cc: brand.cc,
      price: priceStr,
    };
  });
}

function drawMotoSilhouette(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number, ink: string, accent: string) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Rear & front wheels
  ctx.lineWidth = 6;
  ctx.strokeStyle = ink;
  ctx.beginPath();
  ctx.arc(-74, 24, 32, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(78, 24, 32, 0, Math.PI * 2);
  ctx.stroke();

  // Inner rims in signal red
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = accent;
  ctx.beginPath();
  ctx.arc(-74, 24, 20, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(78, 24, 20, 0, Math.PI * 2);
  ctx.stroke();

  // Frame, tank & tail silhouette
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.moveTo(-88, -8);
  ctx.lineTo(-42, -14);
  ctx.quadraticCurveTo(-8, -42, 34, -36);
  ctx.lineTo(54, -22);
  ctx.lineTo(20, 18);
  ctx.lineTo(-46, 18);
  ctx.closePath();
  ctx.fill();

  // Front forks & headlamp
  ctx.lineWidth = 5;
  ctx.strokeStyle = ink;
  ctx.beginPath();
  ctx.moveTo(46, -34);
  ctx.lineTo(78, 24);
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(62, -26, 8, 0, Math.PI * 2);
  ctx.fill();

  // Exhaust pipe
  ctx.lineWidth = 5;
  ctx.strokeStyle = accent;
  ctx.beginPath();
  ctx.moveTo(-12, 22);
  ctx.lineTo(-88, 18);
  ctx.stroke();

  ctx.restore();
}

export function buildModelArtwork(
  brand: BrandDef,
  model: BikeModel,
  idx: number,
  logoImg: HTMLImageElement | null,
  bikePhotoImg?: HTMLImageElement | null
): { spineUrl: string; coverUrl: string } {
  // 1. Spine texture (220 x 1160 -> 1:5.27 ratio)
  const sw = 220;
  const sh = 1160;
  const sc = document.createElement('canvas');
  sc.width = sw;
  sc.height = sh;
  const sctx = sc.getContext('2d')!;

  const paletteCycle = idx % 3; // 0: signal red, 1: warm cream, 2: obsidian black
  const bg = paletteCycle === 0 ? '#D2372A' : paletteCycle === 1 ? '#EDE6DC' : '#1B1715';
  const fg = paletteCycle === 1 ? '#141110' : '#EDE6DC';
  const subAccent = paletteCycle === 0 ? '#141110' : '#D2372A';

  sctx.fillStyle = bg;
  sctx.fillRect(0, 0, sw, sh);

  // Subtle worn spine crease lines
  sctx.fillStyle = 'rgba(0,0,0,0.16)';
  sctx.fillRect(0, 0, 14, sh);
  sctx.fillRect(sw - 10, 0, 10, sh);
  sctx.strokeStyle = fg;
  sctx.globalAlpha = 0.25;
  sctx.lineWidth = 2;
  sctx.strokeRect(16, 16, sw - 32, sh - 32);
  sctx.globalAlpha = 1;

  // Bike photo or ink emblem at top of spine
  if (bikePhotoImg && bikePhotoImg.naturalWidth > 0) {
    const maxW = 160;
    const maxH = 100;
    const scale = Math.min(maxW / bikePhotoImg.naturalWidth, maxH / bikePhotoImg.naturalHeight);
    const dw = bikePhotoImg.naturalWidth * scale;
    const dh = bikePhotoImg.naturalHeight * scale;
    sctx.drawImage(bikePhotoImg, (sw - dw) / 2, 130 - dh / 2, dw, dh);
  } else {
    drawMotoSilhouette(sctx, sw / 2, 130, 0.56, fg, subAccent);
  }

  // Vertical title along spine
  sctx.save();
  sctx.translate(sw / 2 + 12, sh / 2 + 30);
  sctx.rotate(-Math.PI / 2);
  sctx.fillStyle = fg;
  sctx.font = '600 44px "Newsreader", Georgia, serif';
  sctx.textAlign = 'center';
  sctx.textBaseline = 'middle';
  const shortTitle = model.name.length > 22 ? model.name.slice(0, 21) + '…' : model.name;
  sctx.fillText(shortTitle.toUpperCase(), 0, 0);
  sctx.restore();

  // Brand stamp + boxed badge at bottom
  sctx.fillStyle = subAccent;
  sctx.font = '600 20px "Inter Tight", Arial, sans-serif';
  sctx.textAlign = 'center';
  sctx.fillText(brand.brand.toUpperCase(), sw / 2, sh - 132);

  sctx.strokeStyle = fg;
  sctx.lineWidth = 2.5;
  sctx.strokeRect(36, sh - 102, sw - 72, 46);
  sctx.fillStyle = fg;
  sctx.font = '600 18px "Inter Tight", Arial, sans-serif';
  sctx.fillText(model.year, sw / 2, sh - 73);

  // 2. Cover texture (474 x 846 -> 1:1.78 ratio)
  const cw = 474;
  const ch = 846;
  const cc = document.createElement('canvas');
  cc.width = cw;
  cc.height = ch;
  const cctx = cc.getContext('2d')!;

  cctx.fillStyle = '#181413';
  cctx.fillRect(0, 0, cw, ch);

  // Pulp-noir screen-print sun/halo
  const halo = cctx.createRadialGradient(cw / 2, ch * 0.54, 10, cw / 2, ch * 0.54, 210);
  halo.addColorStop(0, 'rgba(210, 55, 42, 0.92)');
  halo.addColorStop(0.55, 'rgba(210, 55, 42, 0.35)');
  halo.addColorStop(1, 'rgba(24, 20, 19, 0)');
  cctx.fillStyle = halo;
  cctx.fillRect(0, 240, cw, 440);

  // Outer editorial border
  cctx.strokeStyle = 'rgba(237, 230, 220, 0.5)';
  cctx.lineWidth = 2;
  cctx.strokeRect(22, 22, cw - 44, ch - 44);

  // Top header
  cctx.fillStyle = '#D2372A';
  cctx.font = '600 15px "Inter Tight", Arial, sans-serif';
  cctx.textAlign = 'center';
  cctx.fillText(`A ${brand.brand.toUpperCase()} EDITION`, cw / 2, 68);

  // Title (wrapped up to 2 lines)
  cctx.fillStyle = '#EDE6DC';
  cctx.font = '400 48px "Newsreader", Georgia, serif';
  const words = model.name.split(' ');
  const mid = Math.ceil(words.length / 2);
  const line1 = words.length > 2 ? words.slice(0, mid).join(' ') : model.name;
  const line2 = words.length > 2 ? words.slice(mid).join(' ') : '';
  cctx.fillText(line1, cw / 2, 138, cw - 68);
  if (line2) {
    cctx.fillText(line2, cw / 2, 190, cw - 68);
  }

  // Center bike photo (if available) or noir motorcycle silhouette
  if (bikePhotoImg && bikePhotoImg.naturalWidth > 0) {
    const maxW = 414;
    const maxH = 290;
    const scale = Math.min(maxW / bikePhotoImg.naturalWidth, maxH / bikePhotoImg.naturalHeight);
    const dw = bikePhotoImg.naturalWidth * scale;
    const dh = bikePhotoImg.naturalHeight * scale;
    cctx.drawImage(bikePhotoImg, (cw - dw) / 2, ch * 0.51 - dh / 2, dw, dh);
  } else {
    drawMotoSilhouette(cctx, cw / 2, ch * 0.54, 1.48, '#EDE6DC', '#D2372A');
  }

  // Brand logo pill if loaded
  if (logoImg && logoImg.naturalWidth > 0) {
    cctx.save();
    cctx.fillStyle = '#EDE6DC';
    cctx.beginPath();
    cctx.roundRect(cw / 2 - 58, ch * 0.72, 116, 56, 8);
    cctx.fill();
    const maxW = 100;
    const maxH = 40;
    const scale = Math.min(maxW / logoImg.naturalWidth, maxH / logoImg.naturalHeight);
    const dw = logoImg.naturalWidth * scale;
    const dh = logoImg.naturalHeight * scale;
    cctx.drawImage(logoImg, cw / 2 - dw / 2, ch * 0.72 + (56 - dh) / 2, dw, dh);
    cctx.restore();
  }

  // Bottom-left spec & bottom-right badge
  cctx.fillStyle = '#9B9187';
  cctx.font = '500 15px "Inter Tight", Arial, sans-serif';
  cctx.textAlign = 'left';
  cctx.fillText(model.cc.toUpperCase(), 42, ch - 52);

  cctx.strokeStyle = '#EDE6DC';
  cctx.lineWidth = 1.5;
  cctx.strokeRect(cw - 148, ch - 76, 106, 34);
  cctx.fillStyle = '#EDE6DC';
  cctx.font = '600 14px "Inter Tight", Arial, sans-serif';
  cctx.textAlign = 'center';
  cctx.fillText(model.price, cw - 95, ch - 54);

  return {
    spineUrl: sc.toDataURL('image/png'),
    coverUrl: cc.toDataURL('image/png'),
  };
}
