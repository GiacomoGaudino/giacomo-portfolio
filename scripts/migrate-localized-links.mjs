
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()

const sourceDirectory =
    path.join(root, 'src')

const localizedLinkFile = path.join(
    sourceDirectory,
    'components',
    'ui',
    'LocalizedLink.jsx'
)

const utilityFile = path.join(
    sourceDirectory,
    'utils',
    'localizedPath.js'
)

function getFiles(directory) {
    return fs.readdirSync(
        directory,
        { withFileTypes: true }
    ).flatMap(entry => {
        const file = path.join(
            directory,
            entry.name
        )

        return entry.isDirectory()
            ? getFiles(file)
            : [file]
    })
}

function relativeImport(file, destination) {
    let relative = path.relative(
        path.dirname(file),
        destination
    )

    relative = relative
        .replace(/\\/g, '/')
        .replace(/\.(jsx|js)$/, '')

    if (!relative.startsWith('.')) {
        relative = `./${relative}`
    }

    return relative
}

const excludedFiles = [
    'LocalizedLink.jsx',
    'LocalizedLayout.jsx',
    'LanguageToggle.jsx',
    'ScrollManager.jsx',
    'App.jsx',
]

const files = getFiles(sourceDirectory)
    .filter(file =>
        /\.(jsx|js)$/.test(file)
    )
    .filter(file =>
        !excludedFiles.includes(
            path.basename(file)
        )
    )

const changes = []

for (const file of files) {
    const original =
        fs.readFileSync(file, 'utf8')

    let updated = original

    // Replace React Router Link imports

    updated = updated.replace(
        /import\s*\{([^}]+)\}\s*from\s*(['"])react-router\2\s*;?/g,
        (full, imports) => {

            const names = imports
                .split(',')
                .map(item => item.trim())
                .filter(Boolean)

            if (!names.includes('Link')) {
                return full
            }

            const remaining = names.filter(
                name => name !== 'Link'
            )

            const destination = relativeImport(
                file,
                localizedLinkFile
            )

            const routerImport =
                remaining.length
                    ? `import { ${remaining.join(', ')} } from 'react-router'\n`
                    : ''

            return routerImport +
                `import Link from '${destination}'\n`
        }
    )

    // Update Navbar ScrollSpy

    if (
        path.basename(file) === 'Navbar.jsx' &&
        updated.includes("location.pathname === '/'")
    ) {
        const destination = relativeImport(
            file,
            utilityFile
        )

        if (!updated.includes(
            'import { removeLanguagePrefix }'
        )) {
            updated =
                `import { removeLanguagePrefix } from '${destination}'\n` +
                updated
        }

        updated = updated.replace(
            /location\.pathname\s*===\s*['"]\/['"]/g,
            "removeLanguagePrefix(location.pathname) === '/'"
        )
    }

    // Localize the privacy link in Contact

    if (path.basename(file) === 'Contact.jsx') {
        updated = updated.replace(
            /href\s*=\s*['"]\/privacy['"]/g,
            "href={`/${i18n.resolvedLanguage === 'en' ? 'en' : 'it'}/privacy`}"
        )
    }

    if (updated !== original) {
        changes.push({
            file,
            original,
            updated,
        })
    }
}

const dryRun =
    process.argv.includes('--dry-run')

console.log(
    '\nLocalized link migration\n'
)

for (const change of changes) {

    const filename =
        path.relative(root, change.file)

    console.log(
        `${dryRun ? 'Would update' : 'Updated'}: ${filename}`
    )

    if (!dryRun) {
        fs.writeFileSync(
            change.file,
            change.updated,
            'utf8'
        )
    }
}

console.log(
    `\nTotal files: ${changes.length}`
)

if (dryRun) {
    console.log(
        'Preview only. No files were modified.'
    )
} else {
    console.log(
        'Migration completed.'
    )
}
