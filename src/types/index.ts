export type Node = {
  char?: string;
  freq: number;
  left?: Node;
  right?: Node;
};

export type Props = { root: Node };

export type PositionedNode = Omit<Node, "left" | "right"> & {
  x: number;
  y: number;
  left?: PositionedNode;
  right?: PositionedNode;
};

export interface OutputBlockType {
  title: string;
  content: string;
  isCopied: boolean;
  onCopy: () => void;
  onDownload: () => void;
  color: string;
}

export interface UploadToggleType {
  heading: string;
  type: ".txt" | ".huff";
  toUpload: boolean;
  onToggle: () => void;
}
