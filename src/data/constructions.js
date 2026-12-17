import battleRifleClayImage from '../assets/images/showcase-renders/BR14-Clay.png'
import battleRifleClayThumb from '../assets/images/showcase-renders/BR14-Clay.png?w=320&format=webp'
import battleRifleTexturedImage from '../assets/images/showcase-renders/BR14-Polymer.png'
import battleRifleTexturedThumb from '../assets/images/showcase-renders/BR14-Polymer.png?w=320&format=webp'

import liquidPistonPumpImage from '../assets/images/prints/liquid-piston-pump-build.jpeg'
import liquidPistonPumpThumb from '../assets/images/prints/liquid-piston-pump-build.jpeg?w=320&format=webp'

import bbLoaderImage from '../assets/images/prints/electric-bb-loader-build.jpeg'
import bbLoaderThumb from '../assets/images/prints/electric-bb-loader-build.jpeg?w=320&format=webp'

const bespokeFull = import.meta.glob('../assets/images/bespoke/**/*.jpg', { eager: true, import: 'default' })
const bespokeThumbs = import.meta.glob('../assets/images/bespoke/**/*.jpg', { eager: true, import: 'default', query: { w: 320, format: 'webp' } })

const bespokeImages = (folder, prefix, order, label) => order.map((n) => {
    const path = `../assets/images/bespoke/${folder}/${prefix}-${n}.jpg`
    return { src: bespokeFull[path], thumb: bespokeThumbs[path], alt: `${label}, image ${n}` }
})

const pouchImages = bespokeImages('DummyPouch', 'dummy-pouch-blue', [0, 1, 8, 7, 6, 5, 4, 3, 2], 'Bespoke dummy pouch')
const adminPouchImages = bespokeImages('AdminPouch', 'admin-pouch-guerewe', [1, 2, 3, 4, 5, 6, 7, 8], 'Bespoke admin pouch')

export default [
    {
        title: 'Battle Rifle 14 Vented',
        category: 'Computer Aided Design',
        description: 'Battle Rifle concept with classic M14 lines combined with a ventilated handguard. Modelled sometime during the pandemic, re-lit and re-textured end of 2026.',
        images: [
            { src: battleRifleClayImage, thumb: battleRifleClayThumb, alt: 'Battle Rifle 14 Vented, clay render' },
            { src: battleRifleTexturedImage, thumb: battleRifleTexturedThumb, alt: 'Battle Rifle 14 Vented, textured render' }
        ],
        tags: ['CAD', '3D Modeling', 'Blender', 'Concept Art']
    },
    {
        title: 'Liquid Piston Pump',
        category: 'Computer Aided Design',
        description: 'Concept build for a liquid piston pump, exploring innovative fluid dynamics and mechanical design.',
        images: [
            { src: liquidPistonPumpImage, thumb: liquidPistonPumpThumb, alt: 'Liquid piston pump build' },
        ],
        tags: ['CAD', '3D Modeling', 'Fusion', '3D Printing']
    },
    {
        title: 'Electric BB Loader',
        category: 'Computer Aided Design',
        description: 'Build for an electric BB loader fitted inside a NATO ammo can. Designed by {link to credits}',
        images: [
            { src: bbLoaderImage, thumb: bbLoaderThumb, alt: 'Electric BB loader build' },
        ],
        tags: ['CAD', '3D Modeling', 'Fusion', '3D Printing']
    },
    { title: 'Bespoke Dummy Pouch',
        category: 'Sewing',
        description: 'Custom-made dummy pouch for training purposes.',
        images: pouchImages,
        tags: ['Sewing', 'Textile', 'Craft']
    },
    {
        title: 'Bespoke Admin Pouch',
        category: 'Sewing',
        description: 'Bespoke admin pouch made from recycled Rewe shopping bags. Design inspired by Tasmanian Tiger products.',
        images: adminPouchImages,
        tags: ['Sewing', 'Textile', 'Craft']
    }
]