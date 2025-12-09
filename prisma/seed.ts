import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Create the global Hall if it doesn't exist
  const globalHall = await prisma.hall.upsert({
    where: { slug: "global" },
    update: {},
    create: {
      slug: "global",
      name: "The Hall",
      type: "GLOBAL",
    },
  });

  console.log("✨ Global Hall created:", globalHall);

  // Add some sample entries to the global hall
  const sampleEntries = [
    {
      nickname: "Anónimo del Vacío",
      phrase: "El ego es un espejo que refleja solo lo que queremos ver.",
      amountCents: 6666,
      imageUrl: "https://api.dicebear.com/7.x/personas/svg?seed=void",
    },
    {
      nickname: "Buscador de Sombras",
      phrase: "Ofrezco mis dudas al altar del olvido.",
      amountCents: 4200,
      imageUrl: "https://api.dicebear.com/7.x/personas/svg?seed=shadow",
    },
    {
      nickname: "El Eterno",
      phrase: "Nada permanece, pero todo deja huella.",
      amountCents: 3333,
      imageUrl: "https://api.dicebear.com/7.x/personas/svg?seed=eternal",
    },
    {
      nickname: "Susurro Perdido",
      phrase: "En el silencio encontré lo que buscaba... nada.",
      amountCents: 2500,
      imageUrl: "https://api.dicebear.com/7.x/personas/svg?seed=whisper",
    },
    {
      nickname: "Eco Distante",
      phrase: "Mi voz rebota en paredes que no existen.",
      amountCents: 1999,
      imageUrl: "https://api.dicebear.com/7.x/personas/svg?seed=echo",
    },
  ];

  for (const entry of sampleEntries) {
    await prisma.entry.create({
      data: {
        ...entry,
        hallId: globalHall.id,
      },
    });
  }

  console.log("✨ Sample entries created:", sampleEntries.length);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

