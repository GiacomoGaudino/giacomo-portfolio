
export const projects = [
    {
        id: '01',
        slug: 'del-velabro',
        name: 'Del Velabro',
        category: 'website',
        type: 'website',
        featured: true,
        technologies: [
            'Laravel',
            'PHP',
            'Blade',
            'Filament',
        ],
        color: '#A8AD96',
        cover: '/images/projects/del-velabro/cover.webp',
        gallery: [
            '/images/projects/del-velabro/detail-01.webp',
            '/images/projects/del-velabro/detail-02.webp',
            '/images/projects/del-velabro/mobile.webp',
        ],
        github: null,
        live: null,
    },
    {
        id: '02',
        slug: 'cartify',
        name: 'Cartify',
        category: 'ecommerce',
        type: 'personal',
        featured: true,
        technologies: [
            'Laravel',
            'PHP',
            'MySQL',
            'Stripe',
            'Tailwind CSS',
        ],
        color: '#A5B6CE',
        cover: '/images/projects/cartify/cover.webp',
        gallery: [
            '/images/projects/cartify/detail-01.webp',
            '/images/projects/cartify/detail-02.webp',
            '/images/projects/cartify/mobile.webp',
        ],
        github: 'https://github.com/GiacomoGaudino/Cartify',
        live: null,
    },
    {
        id: '03',
        slug: 'taskflow',
        name: 'TaskFlow',
        category: 'webapp',
        type: 'personal',
        featured: true,
        technologies: [
            'Laravel',
            'PHP',
            'MySQL',
            'MVC',
        ],
        color: '#B2AACF',
        cover: '/images/projects/taskflow/cover.webp',
        gallery: [
            '/images/projects/taskflow/detail-01.webp',
            '/images/projects/taskflow/detail-02.webp',
            '/images/projects/taskflow/mobile.webp',
        ],
        github: 'https://github.com/GiacomoGaudino/TaskFlow',
        live: null,
    },
    {
        id: '04',
        slug: 'booknest',
        name: 'BookNest',
        category: 'webapp',
        type: 'personal',
        featured: true,
        technologies: [
            'Laravel',
            'PHP',
            'Blade',
            'Tailwind CSS',
            'MySQL',
        ],
        color: '#C6AE96',
        cover: '/images/projects/booknest/cover.webp',
        gallery: [
            '/images/projects/booknest/detail-01.webp',
            '/images/projects/booknest/detail-02.webp',
            '/images/projects/booknest/mobile.webp',
        ],
        github: 'https://github.com/GiacomoGaudino/BookNest',
        live: null,
    },
]

export function getProjectBySlug(slug) {
    return projects.find(project => project.slug === slug)
}

export function getFeaturedProjects() {
    return projects.filter(project => project.featured)
}

export function getNextProject(slug) {
    const index = projects.findIndex(
        project => project.slug === slug
    )

    if (index === -1) return null

    return projects[(index + 1) % projects.length]
}
