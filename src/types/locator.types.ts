export type LocatorStrategy =
  | 'role'
  | 'testId'
  | 'css'
  | 'id'
  | 'class'
  | 'text';

export interface LocatorDefinition {
  strategy: LocatorStrategy;
  value: string;
  options?: Record<string, any>;
}