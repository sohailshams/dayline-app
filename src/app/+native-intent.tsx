export const redirectSystemPath = ({
  path,
}: {
  path: string;
  initial: boolean;
}) => {
  return path.includes('hosted-callback') ? '/' : path;
};
