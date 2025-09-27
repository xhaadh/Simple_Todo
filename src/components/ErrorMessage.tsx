interface Props {
  message: string;
}

export default function ErrorMessage({ message }: Props) {
  return <span className="text-red-500 text-sm ml-2">{message}</span>;
}
