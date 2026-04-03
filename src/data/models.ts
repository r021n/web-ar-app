export interface ModelData {
  id: string;
  name: string;
  description: string;
  modelPath: string;
}

export const models: ModelData[] = [
  {
    id: "robot",
    name: "Robot",
    description: "A friendly robot character",
    modelPath: "/models/robot.glb",
  },
  {
    id: "cat",
    name: "Cat",
    description: "A cute cat",
    modelPath: "/models/cat.glb",
  },
  {
    id: "car",
    name: "Car",
    description: "A sports car",
    modelPath: "/models/car.glb",
  },
  {
    id: "building",
    name: "Building",
    description: "A small building",
    modelPath: "/models/building.glb",
  },
  {
    id: "astronaut",
    name: "Astronaut",
    description: "An astronaut character",
    modelPath: "/models/astronaut.glb",
  },
];
