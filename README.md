# The Hall

> Un lugar enigmático para los que están dispuestos a ofrecer algo al vacío por unos segundos más de atención.

## 🌑 Descripción

**The Hall** es una web enigmática donde los usuarios pueden dejar "ofrendas de ego" - una combinación de nick, frase y cantidad ofrecida. Las entradas se ordenan por cantidad, creando un ranking de quienes más han ofrecido al vacío.

### Características

- **Hall Global**: Un muro público donde cualquiera puede dejar su ofrenda
- **Halls de Creadores**: Cada creador puede tener su propio Hall con URL personalizada
- **Overlay para OBS**: Vista optimizada para streamers mostrando el Top 5

## 🛠️ Stack Técnico

- **Next.js 15** (App Router) con TypeScript
- **Tailwind CSS** para estilos
- **Prisma** como ORM
- **SQLite** para desarrollo local

## 🚀 Instalación

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
DATABASE_URL="file:./dev.db"
```

### 3. Configurar la base de datos

```bash
# Generar el cliente de Prisma
npx prisma generate

# Crear la base de datos y aplicar migraciones
npx prisma db push

# (Opcional) Poblar con datos de ejemplo
npm run db:seed
```

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
thehall/
├── prisma/
│   ├── schema.prisma      # Modelo de datos
│   └── seed.ts            # Datos de ejemplo
├── src/
│   ├── app/
│   │   ├── page.tsx       # Landing principal
│   │   ├── h/[slug]/      # Vista de Hall
│   │   ├── overlay/[slug]/ # Overlay para OBS
│   │   ├── creators/      # Onboarding creadores
│   │   └── api/           # API routes
│   ├── components/        # Componentes React
│   └── lib/              # Utilidades
└── ...
```

## 🛤️ Rutas

| Ruta | Descripción |
|------|-------------|
| `/` | Landing principal con métricas globales |
| `/h/global` | Hall global público |
| `/h/[slug]` | Hall de un creador específico |
| `/overlay/[slug]` | Overlay para OBS (Top 5) |
| `/creators` | Crear nuevo Hall de creador |

## 🎮 API Endpoints

### Halls

- `GET /api/halls` - Listar todos los halls
- `POST /api/halls` - Crear nuevo hall

### Entries

- `GET /api/halls/[slug]/entries` - Listar entradas de un hall
- `POST /api/halls/[slug]/entries` - Crear nueva entrada

## 📺 Uso del Overlay en OBS

1. Crea tu Hall en `/creators`
2. Ve a `/overlay/tu-slug`
3. En OBS, añade una "Browser Source"
4. URL: `http://localhost:3000/overlay/tu-slug`
5. Dimensiones recomendadas: 400x600px
6. Marca "Refresh browser when scene becomes active"

## 🎨 Personalización

Los colores del tema están definidos en `tailwind.config.ts`:

- `hall-void`: Fondo principal (#0a0a0b)
- `hall-dark`: Fondo secundario (#111113)
- `hall-accent`: Color de acento dorado (#c9a227)

## 📝 Scripts disponibles

```bash
npm run dev        # Servidor de desarrollo
npm run build      # Build de producción
npm run start      # Iniciar producción
npm run lint       # Ejecutar linter
npm run db:migrate # Crear migración de Prisma
npm run db:push    # Aplicar cambios de schema
npm run db:seed    # Poblar base de datos
npm run db:studio  # Abrir Prisma Studio
```

## ⚠️ Notas

- Esta es una versión MVP sin pagos reales integrados
- No hay sistema de autenticación implementado
- Las imágenes se cargan desde URLs externas

## 📄 Licencia

MIT

