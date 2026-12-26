import { FactType } from "@/types/validators"

const facts: FactType[] = [
  { fact: "Octopuses have three hearts." },
  { fact: "A day on Venus lasts longer than its year." },
  { fact: "Bananas are berries, but strawberries aren't." },
  { fact: "Lagos and New York are both built partly on islands." },
  { fact: "The Eiffel Tower grows by several centimetres on hot days." },
]

export const fetchFacts = async (): Promise<FactType[]> => [
  facts[Math.floor(Math.random() * facts.length)],
]
