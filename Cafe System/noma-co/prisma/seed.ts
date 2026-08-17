import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create Categories
  const coffeeCat = await prisma.menuCategory.create({ data: { name: 'Coffee', description: 'Specialty roasted beans' } });
  const breakfastCat = await prisma.menuCategory.create({ data: { name: 'Breakfast', description: 'Served until 11:30 AM' } });
  const brunchCat = await prisma.menuCategory.create({ data: { name: 'Brunch', description: 'Available all day' } });
  const dessertCat = await prisma.menuCategory.create({ data: { name: 'Desserts', description: 'Sweet endings' } });

  // Create Items
  await prisma.menuItem.create({
    data: {
      name: 'Espresso Tonic',
      description: 'Double espresso, tonic, citrus',
      price: 280,
      categoryId: coffeeCat.id,
      isVegetarian: true,
      ingredients: 'Espresso, Tonic Water, Orange Peel, Ice',
      isBestseller: true
    }
  });

  await prisma.menuItem.create({
    data: {
      name: 'Brown Butter Croissant',
      description: 'Flaky pastry, brown butter glaze',
      price: 240,
      categoryId: breakfastCat.id,
      isVegetarian: true,
      ingredients: 'Flour, Butter, Sugar, Yeast, Brown Butter',
      isBestseller: true
    }
  });

  await prisma.menuItem.create({
    data: {
      name: 'Noma Breakfast',
      description: 'Sourdough, eggs, greens, house butter',
      price: 420,
      categoryId: brunchCat.id,
      isVegetarian: false,
      ingredients: 'Sourdough Bread, 2 Eggs, Mixed Greens, Cultured Butter',
      isBestseller: true
    }
  });

  await prisma.menuItem.create({
    data: {
      name: 'Pistachio Tiramisu',
      description: 'Mascarpone, espresso, pistachio',
      price: 360,
      categoryId: dessertCat.id,
      isVegetarian: true,
      ingredients: 'Mascarpone, Espresso, Ladyfingers, Pistachio Paste, Crushed Pistachios',
      isBestseller: true
    }
  });
  
  await prisma.menuItem.create({
    data: {
      name: 'Citrus Cold Brew',
      description: 'Cold brew, orange peel, tonic',
      price: 300,
      categoryId: coffeeCat.id,
      isVegetarian: true,
      ingredients: 'Cold Brew Coffee, Orange Peel, Tonic Water, Ice',
    }
  });

  await prisma.menuItem.create({
    data: {
      name: 'Truffle Mushroom Toast',
      description: 'Wild mushrooms, sourdough, parmesan',
      price: 440,
      categoryId: brunchCat.id,
      isVegetarian: true,
      ingredients: 'Sourdough, Wild Mushrooms, Truffle Oil, Parmesan, Thyme',
    }
  });

  // Create Tables
  for(let i=1; i<=7; i++) {
    await prisma.table.create({
      data: {
        number: `0${i}`,
        seats: i <= 2 ? 2 : i <= 6 ? 4 : 6
      }
    });
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
