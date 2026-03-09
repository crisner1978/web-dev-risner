import { type Container, createModule } from '@evyweb/ioctopus'
import { DocumentClassifierAgent } from '@/agents/classifiers/document-classifier.agent'
import { ImageClassifierAgent } from '@/agents/classifiers/image-classifier.agent'
import { DI_SYMBOLS } from '../di-symbols'

const classifierAgentsModule = createModule()

// Bind document classifier
export const bindClassifierAgentsModule = (container: Container) => {
  // Bind document classifier
  classifierAgentsModule.bind(DI_SYMBOLS.DOCUMENT_CLASSIFIER).toFactory(() => {
    return new DocumentClassifierAgent({
      ai: container.get(DI_SYMBOLS.AI_SDK),
      model: container.get(DI_SYMBOLS.IMAGE_MODEL)
    })
  })

  // Bind image classifier
  classifierAgentsModule.bind(DI_SYMBOLS.IMAGE_CLASSIFIER).toFactory(() => {
    return new ImageClassifierAgent({
      ai: container.get(DI_SYMBOLS.AI_SDK),
      model: container.get(DI_SYMBOLS.IMAGE_MODEL)
    })
  })

  return classifierAgentsModule
}
