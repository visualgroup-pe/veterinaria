import { ArrowRight, Clock, User, BookOpen } from "lucide-react";

const posts = [
  {
    category: "Cuidados Básicos",
    categoryColor: "bg-blue-100 text-blue-700",
    emoji: "🐶",
    title: "Cómo cuidar a tu cachorro en los primeros meses de vida",
    excerpt: "Los primeros meses de un cachorro son cruciales para su desarrollo. Descubre qué vacunas necesita, cómo socializarlo y los cuidados esenciales que debes conocer.",
    author: "Dra. Carla Mendoza",
    readTime: "5 min",
    date: "12 Nov 2024",
    tags: ["cachorro", "cuidados", "desarrollo"],
  },
  {
    category: "Prevención",
    categoryColor: "bg-green-100 text-green-700",
    emoji: "💉",
    title: "Calendario de vacunas 2024: Todo lo que necesitas saber",
    excerpt: "Mantener al día el calendario de vacunas de tu mascota es fundamental para prevenir enfermedades graves. Aquí te explicamos cada vacuna y cuándo aplicarla.",
    author: "Dr. Marco Pineda",
    readTime: "7 min",
    date: "5 Nov 2024",
    tags: ["vacunas", "prevención", "salud"],
  },
  {
    category: "Parásitos",
    categoryColor: "bg-rose-100 text-rose-700",
    emoji: "🛡️",
    title: "Cómo prevenir y eliminar las pulgas en tu mascota",
    excerpt: "Las pulgas son uno de los problemas más comunes en mascotas. Aprende a identificar una infestación, tratarla y prevenirla de forma efectiva y segura.",
    author: "Dra. Ana Rodríguez",
    readTime: "6 min",
    date: "28 Oct 2024",
    tags: ["pulgas", "tratamiento", "prevención"],
  },
  {
    category: "Nutrición",
    categoryColor: "bg-amber-100 text-amber-700",
    emoji: "🐈",
    title: "Nutrición para gatos: lo que debes y no debes darles",
    excerpt: "Una dieta equilibrada es clave para la salud de tu gato. Descubre qué alimentos son ideales, cuáles son tóxicos y cómo calcular las porciones correctas.",
    author: "Dra. Carla Mendoza",
    readTime: "8 min",
    date: "20 Oct 2024",
    tags: ["gatos", "nutrición", "dieta"],
  },
  {
    category: "Geriatría",
    categoryColor: "bg-violet-100 text-violet-700",
    emoji: "🐾",
    title: "Cuidados especiales para mascotas senior",
    excerpt: "Las mascotas mayores de 7 años necesitan atenciones especiales. Conoce los signos de envejecimiento y cómo mantener su calidad de vida en los años dorados.",
    author: "Dr. Marco Pineda",
    readTime: "6 min",
    date: "15 Oct 2024",
    tags: ["senior", "geriatría", "vejez"],
  },
  {
    category: "Grooming",
    categoryColor: "bg-teal-100 text-teal-700",
    emoji: "✂️",
    title: "¿Con qué frecuencia bañar a tu perro? Guía completa",
    excerpt: "La frecuencia de baño depende de la raza, estilo de vida y tipo de pelaje. Aquí te damos una guía clara para mantener a tu perro limpio sin dañar su piel.",
    author: "Groomer Lucia Vargas",
    readTime: "4 min",
    date: "8 Oct 2024",
    tags: ["baño", "grooming", "higiene"],
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-16 gap-6">
          <div>
            <div className="section-badge mb-4">
              <BookOpen size={14} />
              Blog & Consejos
            </div>
            <h2 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: "var(--font-poppins)" }}>
              Aprende a cuidar a{" "}
              <span className="text-gradient">tu mascota</span>
            </h2>
          </div>
          <a
            href="#"
            className="flex items-center gap-2 text-[#0D5C91] font-semibold hover:gap-3 transition-all shrink-0"
          >
            Ver todos los artículos
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <article
              key={post.title}
              className="card-hover bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm group"
            >
              {/* Image placeholder */}
              <div className="h-48 bg-gradient-to-br from-[#F5F7FA] to-[#e8f4fd] flex items-center justify-center relative overflow-hidden">
                <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
                  {post.emoji}
                </span>
                <div
                  className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1.5 rounded-full ${post.categoryColor}`}
                >
                  {post.category}
                </div>
              </div>

              <div className="p-6">
                <h3
                  className="font-bold text-gray-900 mb-3 text-lg leading-tight group-hover:text-[#0D5C91] transition-colors"
                  style={{ fontFamily: "var(--font-poppins)" }}
                >
                  {post.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-1 bg-gray-100 text-gray-500 rounded-lg">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <div className="flex items-center gap-1">
                      <User size={12} />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      {post.readTime}
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">{post.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
