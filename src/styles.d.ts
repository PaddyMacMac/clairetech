import "react";
declare module "react" {
  interface CSSProperties {
    "--map-x"?: string;
    "--map-y"?: string;
    "--wave-mask"?: string;
    "--workflow-step"?: number;
  }
}
