export const foodOvenDesigns = [
  {
    name: 'Bake and Dry Ovens',
    process: 'Baking and moisture removal',
    description: 'Combined heating and drying for food products that need controlled color, texture, and final moisture.',
    details: {
      title: 'CONTINUOUS BAKE & DRY OVENS',
      industry: 'PRETZEL & EXTRUDED SNACK FOOD INDUSTRY',
      introduction: 'Lanly bake and dry ovens are the perfect choice for manufacturers of pretzels and other extruded snack food products. Lanly’s medium capacity and high capacity bake and dry ovens consistently produce high quality pretzels with even coloring and dryness levels. Design features commonly include:',
      features: [
        'Aluminized or Stainless Steel construction',
        'Multiple baking and drying zones with independent controllers for precision baking and drying as well as product manufacturing flexibility',
        'Balanced air distribution duct system to insure air and temperature uniformity and good air to product contact',
        'Complete access along both sides of the oven for inspection and cleaning',
        'Convenient access doors with sweep out framing',
        'High-density insulation to reduce energy losses through the oven walls and roof',
        'Circulation and exhaust fan motors are premium efficiency to help reduce energy consumption',
        'Gas burners with high turndown capability for product bake and dry flexibility',
        'Shop assembled, wired, painted and tested prior to shipping to ensure rapid and trouble-free installation',
        'Multiple conveyors produce tumbling action for even product distribution',
      ],
      options: 'Wash down duty, moisture monitoring and control, PLC and HMI upgrades, all stainless steel construction, adjustable speed fan drives & servo-motor controlled air control dampers.',
    },
  },
  { name: 'Continuous Baking Ovens', process: 'Continuous baking', description: 'Convection baking systems designed for consistent product quality and production throughput.' },
  { name: 'Snack Food Dryers', process: 'Drying and roasting', description: 'Drying systems for snack foods and other products that require repeatable moisture removal.' },
  { name: 'Dual Conveyor Over/Under Ovens', process: 'Multi-zone baking and cooking', description: 'Over/under conveyor layouts for compact, controlled heat-processing lines.' },
  { name: 'Multi-Pass Dryers', process: 'Continuous drying', description: 'Multiple conveyor passes provide the residence time needed for efficient, uniform drying.' },
  { name: 'Process Cookers', process: 'Cooking and thermal processing', description: 'Controlled hot-air systems for cooking food products while maintaining production consistency.' },
  { name: 'Special Purpose Ovens', process: 'Custom heat processing', description: 'Custom-engineered ovens for food applications that do not fit a standard equipment design.' },
]

export const ovenDetailsPath = '/food-oven-designs/details'
export function ovenAnchor(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}
export function ovenDetailsHref(name) {
  return ovenDetailsPath + '/#' + ovenAnchor(name)
}
