 
import { getInjection } from '@/di'
import { throwError } from '@/lib/errors'
import { ProcessedReport } from '@/services/disclosure-reports.service'
import { JSONDiff } from 'autoevals'
import 'dotenv/config'
import { evalite } from 'evalite'
import fs from 'fs/promises'
import path from 'path'

evalite('Damage Analysis', {
  data: async () => [
    {
      input: {
        vin: '137DA8433SE165180'
      },
      expected: {
        vin: '137DA8433SE165180',
        disclosureId: '02a53e95-0ce2-428c-b15d-da1509df234a',
        mediaAssets: 'zexind80bok57',
        results: [
          {
            image: {
              title: "Driver's Front 3/4",
              category: ['exterior', 'damages'],
              description: "Driver's Front 3/4",
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_10_staticjpg_471734.jpg'
            },
            reportedDamage: {
              section: 'Exterior',
              type: 'Driver Fender',
              severity: 'Acceptable Paint Repair',
              value: 'Acceptable Paint Repair',
              artCode: {
                damageCode: 'PR',
                itemCode: '0110',
                itemSubCode: '00',
                severityCode: 'AC'
              }
            },
            analysis: {
              damageType: 'Paint repair',
              severity: 'MINOR',
              description: "Acceptable paint repair on the driver's fender with slight color variations visible.",
              estimatedRepairCost: '$300-$800',
              recommendations: ['Inspect paint for consistency', 'Consider repainting for uniformity'],
              confidence: 0.9,
              impactOnValue: {
                percentage: 5,
                explanation: 'Minor paint repairs can slightly reduce vehicle value due to cosmetic imperfections.'
              },
              repairTimeEstimate: '2-4 hours',
              potentialComplications: ['Color matching issues']
            }
          },
          {
            image: {
              title: 'Back Left 3/4',
              category: ['exterior', 'damages'],
              description: 'Back Left 3/4',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_7_staticjpg_867993.jpg'
            },
            reportedDamage: {
              section: 'Exterior',
              type: 'Driver Quarter Panel',
              severity: 'Acceptable Paint Repair',
              value: 'Acceptable Paint Repair',
              artCode: {
                damageCode: 'PR',
                itemCode: '0180',
                itemSubCode: '00',
                severityCode: 'AC'
              }
            },
            analysis: {
              damageType: 'Paint repair',
              severity: 'MINOR',
              description: 'Acceptable paint repair on driver quarter panel with slight color variation visible.',
              estimatedRepairCost: '$300-$800',
              recommendations: ['Inspect paint for consistency', 'Consider repainting for uniformity'],
              confidence: 0.9,
              impactOnValue: {
                percentage: 5,
                explanation: 'Minor paint repairs can slightly reduce resale value due to perceived quality issues.'
              },
              repairTimeEstimate: '2-4 hours',
              potentialComplications: ['Color matching difficulties']
            }
          },
          {
            image: {
              title: 'Passenger Back 3/4',
              category: ['exterior', 'damages'],
              description: 'Passenger Back 3/4',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_8_staticjpg_821724.jpg'
            },
            reportedDamage: {
              section: 'Exterior',
              type: 'Passenger Quarter',
              severity: 'Acceptable Paint Repair',
              value: 'Acceptable Paint Repair',
              artCode: {
                damageCode: 'PR',
                itemCode: '0380',
                itemSubCode: '00',
                severityCode: 'AC'
              }
            },
            analysis: {
              damageType: 'Paint repair',
              severity: 'MINOR',
              description:
                'Acceptable paint repair on the passenger quarter panel. Slight color variations and surface imperfections visible.',
              estimatedRepairCost: '$300-$800',
              recommendations: ['Inspect paint for consistency', 'Polish and blend paint to match surrounding areas'],
              confidence: 0.9,
              impactOnValue: {
                percentage: 2,
                explanation:
                  'Minor paint repairs can slightly reduce resale value due to perceived cosmetic imperfections.'
              },
              repairTimeEstimate: '2-4 hours',
              potentialComplications: ['Color matching issues']
            }
          },
          {
            image: {
              title: 'Passenger Side Profile',
              category: ['exterior', 'damages'],
              description: 'Passenger Side Profile',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_11_staticjpg_712077.jpg'
            },
            reportedDamage: {
              section: 'Exterior',
              type: 'Passenger Front Door',
              severity: 'Acceptable Paint Repair',
              value: 'Acceptable Paint Repair',
              artCode: {
                damageCode: 'PR',
                itemCode: '0330',
                itemSubCode: '00',
                severityCode: 'AC'
              }
            },
            analysis: {
              damageType: 'Paint repair',
              severity: 'MINOR',
              description: 'Acceptable paint repair on the passenger front door with slight color variation visible.',
              estimatedRepairCost: '$300-$800',
              recommendations: ['Inspect paint for consistency', 'Consider repainting for uniformity'],
              confidence: 0.9,
              impactOnValue: {
                percentage: 5,
                explanation: 'Minor paint repairs can slightly reduce vehicle value due to cosmetic imperfections.'
              },
              repairTimeEstimate: '2-4 hours',
              potentialComplications: ['Color matching issues']
            }
          },
          {
            image: {
              title: 'VIN',
              category: ['misc'],
              description: 'VIN',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_28_staticjpg_581410.jpg'
            },
            reportedDamage: null,
            analysis: {
              damageType: 'No damage',
              severity: 'NONE',
              description: "No visible damage or wear on the vehicle's VIN area.",
              estimatedRepairCost: '$0',
              recommendations: [],
              confidence: 0.95,
              impactOnValue: {
                percentage: 0,
                explanation: 'No damage present, so no impact on vehicle value.'
              },
              repairTimeEstimate: '0 hours',
              potentialComplications: []
            }
          },
          {
            image: {
              title: "Front Seats Driver's Side",
              category: ['interior'],
              description: "Front Seats Driver's Side",
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_12_staticjpg_918115.jpg'
            },
            reportedDamage: null,
            analysis: {
              damageType: 'Interior wear',
              severity: 'MINOR',
              description: "Normal wear on driver's seat and door panel. No visible tears or significant damage.",
              estimatedRepairCost: '$0',
              recommendations: [],
              confidence: 0.95,
              impactOnValue: {
                percentage: 0,
                explanation: 'Normal wear does not affect vehicle value.'
              },
              repairTimeEstimate: '0 hours',
              potentialComplications: []
            }
          },
          {
            image: {
              title: 'Front Driver Undercarriage',
              category: ['exterior', 'damages'],
              description: 'Front Driver Undercarriage',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_34_staticjpg_625838.jpg'
            },
            reportedDamage: {
              section: 'Mechanical & Diagnostic Trouble Codes',
              type: 'Active Visible Leaks From Engine or Undercarriage Area',
              severity: 'Active Leaks',
              value: 'Active Leaks',
              artCode: {
                damageCode: 'LK',
                itemCode: '0510',
                itemSubCode: '04',
                severityCode: 'RE'
              }
            },
            analysis: {
              damageType: 'leaks',
              severity: 'SEVERE',
              description:
                'Active visible leaks from the engine or undercarriage area, indicating potential fluid loss.',
              estimatedRepairCost: '$500-$1500',
              recommendations: [
                'Inspect and identify the source of the leak',
                'Repair or replace damaged components',
                'Refill fluids as necessary',
                'Test for further leaks after repair'
              ],
              confidence: 0.9,
              impactOnValue: {
                percentage: 15,
                explanation:
                  'Active leaks can significantly reduce vehicle value due to potential engine or transmission damage.'
              },
              repairTimeEstimate: '4-8 hours',
              potentialComplications: [
                'Further engine or transmission damage',
                'Increased repair costs if not addressed promptly'
              ]
            }
          },
          {
            image: {
              title: 'All Keys',
              category: ['misc'],
              description: 'All Keys',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_23_staticjpg_615443.jpg'
            },
            reportedDamage: null,
            analysis: {
              damageType: 'Interior wear',
              severity: 'MINOR',
              description: 'Minor wear and dirt accumulation around the gear shift area and on the console surface.',
              estimatedRepairCost: '$0',
              recommendations: [],
              confidence: 0.9,
              impactOnValue: {
                percentage: 0,
                explanation: 'Minor interior wear does not significantly impact vehicle value.'
              },
              repairTimeEstimate: '0 hours',
              potentialComplications: []
            }
          },
          {
            image: {
              title: 'Odometer',
              category: ['interior'],
              description: 'Odometer',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_17_staticjpg_154852.jpg'
            },
            reportedDamage: null,
            analysis: {
              damageType: 'Interior wear',
              severity: 'MINOR',
              description:
                'The steering wheel and dashboard show signs of normal wear consistent with age and use. No significant damage observed.',
              estimatedRepairCost: '$0',
              recommendations: [],
              confidence: 0.95,
              impactOnValue: {
                percentage: 0,
                explanation: 'Normal wear does not affect vehicle value.'
              },
              repairTimeEstimate: '0 hours',
              potentialComplications: []
            }
          },
          {
            image: {
              title: 'Center Console',
              category: ['interior'],
              description: 'Center Console',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_4_staticjpg_139982.jpg'
            },
            reportedDamage: null,
            analysis: {
              damageType: 'Interior wear',
              severity: 'MINOR',
              description:
                'The center console shows signs of normal wear, including slight discoloration and minor scuffs on the surface. No significant damage is visible.',
              estimatedRepairCost: '$0',
              recommendations: [],
              confidence: 0.95,
              impactOnValue: {
                percentage: 0,
                explanation: 'Normal wear does not affect vehicle value.'
              },
              repairTimeEstimate: '0 hours',
              potentialComplications: []
            }
          },
          {
            image: {
              title: 'Headliner/Sunroof',
              category: ['interior'],
              description: 'Headliner/Sunroof',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_19_staticjpg_868813.jpg'
            },
            reportedDamage: null,
            analysis: {
              damageType: 'No damage',
              severity: 'NONE',
              description:
                'The headliner and sunroof area appear to be in good condition with no visible damage or wear.',
              estimatedRepairCost: '$0',
              recommendations: [],
              confidence: 0.95,
              impactOnValue: {
                percentage: 0,
                explanation: 'No impact on vehicle value as no damage is present.'
              },
              repairTimeEstimate: '0 hours',
              potentialComplications: []
            }
          },
          {
            image: {
              title: 'Roof',
              category: ['exterior', 'damages'],
              description: 'Roof',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_32_staticjpg_224934.jpg'
            },
            reportedDamage: {
              section: 'Exterior',
              type: 'Roof - Painted Roof Panel',
              severity: 'Acceptable Paint Repair',
              value: 'Acceptable Paint Repair',
              artCode: {
                damageCode: 'PR',
                itemCode: '0060',
                itemSubCode: '00',
                severityCode: 'AC'
              }
            },
            analysis: {
              damageType: 'Paint repair',
              severity: 'MINOR',
              description:
                'Acceptable paint repair on the roof panel with slight color variations and surface imperfections.',
              estimatedRepairCost: '$300-$800',
              recommendations: ['Inspect paint for consistency', 'Polish and blend paint to match surrounding areas'],
              confidence: 0.9,
              impactOnValue: {
                percentage: 2,
                explanation:
                  'Minor paint repairs can slightly reduce vehicle value due to perceived cosmetic imperfections.'
              },
              repairTimeEstimate: '2-4 hours',
              potentialComplications: ['Color matching issues']
            }
          },
          {
            image: {
              title: 'Second Row',
              category: ['interior'],
              description: 'Second Row',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_16_staticjpg_335995.jpg'
            },
            reportedDamage: null,
            analysis: {
              damageType: 'Interior wear',
              severity: 'MINOR',
              description:
                'Normal wear on seats and interior surfaces, consistent with regular use. No visible tears or significant damage.',
              estimatedRepairCost: '$0',
              recommendations: [],
              confidence: 0.95,
              impactOnValue: {
                percentage: 0,
                explanation: 'Normal wear does not affect vehicle value.'
              },
              repairTimeEstimate: '0 hours',
              potentialComplications: []
            }
          },
          {
            image: {
              title: '3rd Row Seats',
              category: ['interior'],
              description: '3rd Row Seats',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_29_staticjpg_554906.jpg'
            },
            reportedDamage: null,
            analysis: {
              damageType: 'Interior wear',
              severity: 'MINOR',
              description:
                'The interior of the 3rd row seats shows normal wear with slight fabric creasing and minor discoloration. No significant damage or tears observed.',
              estimatedRepairCost: '$0',
              recommendations: [],
              confidence: 0.95,
              impactOnValue: {
                percentage: 0,
                explanation: 'Normal wear does not impact vehicle value.'
              },
              repairTimeEstimate: '0 hours',
              potentialComplications: []
            }
          },
          {
            image: {
              title: 'Inside Trunk',
              category: ['interior'],
              description: 'Inside Trunk',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_20_staticjpg_369901.jpg'
            },
            reportedDamage: null,
            analysis: {
              damageType: 'Interior wear',
              severity: 'MINOR',
              description: 'Normal wear and tear inside the trunk area. No visible damage or significant wear.',
              estimatedRepairCost: '$0',
              recommendations: [],
              confidence: 0.95,
              impactOnValue: {
                percentage: 0,
                explanation: 'No impact on vehicle value due to normal wear.'
              },
              repairTimeEstimate: '0 hours',
              potentialComplications: []
            }
          },
          {
            image: {
              title: 'Rear Undercarriage',
              category: ['exterior', 'damages'],
              description: 'Rear Undercarriage',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_37_staticjpg_673678.jpg'
            },
            reportedDamage: {
              section: 'Mechanical & Diagnostic Trouble Codes',
              type: 'Active Visible Leaks From Engine or Undercarriage Area',
              severity: 'Active Leaks',
              value: 'Active Leaks',
              artCode: {
                damageCode: 'LK',
                itemCode: '0510',
                itemSubCode: '04',
                severityCode: 'RE'
              }
            },
            analysis: {
              damageType: 'leaks',
              severity: 'SEVERE',
              description:
                'Active visible leaks from the undercarriage area, likely from the engine or transmission. The leak appears to be significant, with visible fluid on the ground.',
              estimatedRepairCost: '$500-$1500',
              recommendations: [
                'Inspect and identify the source of the leak',
                'Repair or replace damaged seals or components',
                'Clean the affected area to prevent further damage'
              ],
              confidence: 0.9,
              impactOnValue: {
                percentage: 15,
                explanation:
                  'Active leaks significantly reduce vehicle value due to potential engine or transmission issues.'
              },
              repairTimeEstimate: '4-8 hours',
              potentialComplications: [
                'Potential for further engine or transmission damage',
                'Possible need for extensive part replacements'
              ]
            }
          },
          {
            image: {
              title: 'Second Row Passenger Side',
              category: ['interior'],
              description: 'Second Row Passenger Side',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_38_staticjpg_202257.jpg'
            },
            reportedDamage: null,
            analysis: {
              damageType: 'Interior wear',
              severity: 'MINOR',
              description:
                'Normal wear on the second row passenger side seats and door panel. No visible tears or significant damage.',
              estimatedRepairCost: '$0',
              recommendations: [],
              confidence: 0.95,
              impactOnValue: {
                percentage: 0,
                explanation: 'Normal wear does not affect vehicle value.'
              },
              repairTimeEstimate: '0 hours',
              potentialComplications: []
            }
          },
          {
            image: {
              title: 'Rear Passenger Undercarriage',
              category: ['exterior', 'damages'],
              description: 'Rear Passenger Undercarriage',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_40_staticjpg_517551.jpg'
            },
            reportedDamage: {
              section: 'Mechanical & Diagnostic Trouble Codes',
              type: 'Active Visible Leaks From Engine or Undercarriage Area',
              severity: 'Active Leaks',
              value: 'Active Leaks',
              artCode: {
                damageCode: 'LK',
                itemCode: '0510',
                itemSubCode: '04',
                severityCode: 'RE'
              }
            },
            analysis: {
              damageType: 'leaks',
              severity: 'SEVERE',
              description:
                'Active visible leaks from the rear passenger undercarriage area, indicating potential issues with the engine or transmission system.',
              estimatedRepairCost: '$500-$1500',
              recommendations: [
                'Inspect and identify the source of the leak',
                'Repair or replace damaged components',
                'Check fluid levels and top up if necessary',
                'Test drive to ensure no further leaks'
              ],
              confidence: 0.9,
              impactOnValue: {
                percentage: 15,
                explanation:
                  'Active leaks significantly reduce vehicle value due to potential engine or transmission issues.'
              },
              repairTimeEstimate: '4-8 hours',
              potentialComplications: [
                'Further damage to engine or transmission if not addressed',
                'Potential for increased repair costs if leaks persist'
              ]
            }
          },
          {
            image: {
              title: 'Passenger Seat',
              category: ['interior'],
              description: 'Passenger Seat',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_13_staticjpg_669852.jpg'
            },
            reportedDamage: null,
            analysis: {
              damageType: 'Interior wear',
              severity: 'MINOR',
              description:
                'Normal wear on passenger seat and interior surfaces. No visible tears or significant damage.',
              estimatedRepairCost: '$0',
              recommendations: [],
              confidence: 0.95,
              impactOnValue: {
                percentage: 0,
                explanation: 'Normal wear does not affect vehicle value.'
              },
              repairTimeEstimate: '0 hours',
              potentialComplications: []
            }
          },
          {
            image: {
              title: 'Glovebox',
              category: ['interior'],
              description: 'Glovebox',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_15_staticjpg_537333.jpg'
            },
            reportedDamage: null,
            analysis: {
              damageType: 'Interior wear',
              severity: 'MINOR',
              description:
                'The glovebox area shows minor wear typical of vehicle interiors. No significant damage or repairs needed.',
              estimatedRepairCost: '$0',
              recommendations: [],
              confidence: 0.95,
              impactOnValue: {
                percentage: 0,
                explanation: 'No impact on vehicle value due to normal wear.'
              },
              repairTimeEstimate: '0 hours',
              potentialComplications: []
            }
          },
          {
            image: {
              title: 'Front Engine Undercarriage',
              category: ['exterior', 'damages'],
              description: 'Front Engine Undercarriage',
              location: null,
              fullUrl: 'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det_41_staticjpg_938029.jpg'
            },
            reportedDamage: {
              section: 'Mechanical & Diagnostic Trouble Codes',
              type: 'Active Visible Leaks From Engine or Undercarriage Area',
              severity: 'Active Leaks',
              value: 'Active Leaks',
              artCode: {
                damageCode: 'LK',
                itemCode: '0510',
                itemSubCode: '04',
                severityCode: 'RE'
              }
            },
            analysis: {
              damageType: 'leaks',
              severity: 'SEVERE',
              description:
                'Active visible leaks from the engine or undercarriage area, indicating potential fluid loss.',
              estimatedRepairCost: '$500-$1500',
              recommendations: [
                'Inspect and identify the source of the leak',
                'Repair or replace damaged components',
                'Refill fluids as necessary',
                'Test for further leaks after repair'
              ],
              confidence: 0.9,
              impactOnValue: {
                percentage: 15,
                explanation:
                  'Active leaks can significantly reduce vehicle value due to potential engine or transmission damage.'
              },
              repairTimeEstimate: '4-8 hours',
              potentialComplications: [
                'Further engine or transmission damage',
                'Increased repair costs if not addressed promptly'
              ]
            }
          },
          {
            image: {
              title: null,
              category: ['features'],
              description: 'oil cap, dipstick',
              location: null,
              fullUrl:
                'https://i.fyuse.com/group/d0uu30goxg6ldayb/zexind80bok57/snaps/det1711401846026229jpg_202482.jpg'
            },
            reportedDamage: null,
            analysis: {
              damageType: 'No damage',
              severity: 'NONE',
              description:
                'The engine bay appears to be in normal condition with no visible leaks or damage. Dust and dirt are present, which is typical for an engine compartment.',
              estimatedRepairCost: '$0',
              recommendations: [],
              confidence: 0.95,
              impactOnValue: {
                percentage: 0,
                explanation: 'No impact on vehicle value as no damage is present.'
              },
              repairTimeEstimate: '0 hours',
              potentialComplications: []
            }
          }
        ],
        grade: {
          value: 3.2,
          description: 'Average'
        }
      }
    }
  ],
  task: async (input) => {
    const reportsPath = path.join(process.cwd(), 'public/data/processed-reports.json')
    const reportsData = await fs.readFile(reportsPath, 'utf-8')
    const reports = JSON.parse(reportsData) as ProcessedReport[]
    const report = reports.find((r: any) => r.vin === input.vin) ?? throwError('NOT_FOUND_ERROR', 'Report not found')

    const analysis = await getInjection('DAMAGE_ANALYSIS_SERVICE')(report)

    return analysis
  },
  scorers: [JSONDiff]
})
