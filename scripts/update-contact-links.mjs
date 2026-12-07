
import fs from 'node:fs'

const files = [
    'src/components/layout/Navbar.jsx',
    'src/sections/Hero.jsx',
    'src/sections/Services.jsx',
    'src/sections/FAQ.jsx',
    'src/pages/ProjectDetail.jsx',
]

let updatedFiles = 0

for (const file of files) {

    if (!fs.existsSync(file)) {
        console.log(`Skipped: ${file}`)
        continue
    }

    const original =
        fs.readFileSync(file, 'utf8')

    let updated = original

    updated = updated.replace(
        /(['"])\/#contact\1/g,
        '$1/#contact-form$1'
    )

    // Preserve ScrollSpy in the mobile navbar

    if (file.endsWith('Navbar.jsx')) {
        updated = updated.replace(
            /activeSection === sectionId/g,
            "activeSection === (sectionId === 'contact-form' ? 'contact' : sectionId)"
        )
    }

    if (updated === original) {
        console.log(`Unchanged: ${file}`)
        continue
    }

    fs.writeFileSync(
        file,
        updated,
        'utf8'
    )

    updatedFiles++

    console.log(`Updated: ${file}`)
}

console.log(
    `\nTotal updated files: ${updatedFiles}`
)
