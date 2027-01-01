export interface GeneratedCodeProps {
  code: string;
  language: string;
  // The whole name screen readers announce, since outputs differ: generated code, a converted file, an optimised one.
  label: string;
}
