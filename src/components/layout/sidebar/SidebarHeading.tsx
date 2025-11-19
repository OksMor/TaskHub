interface Props {
  title: string;
}

export function SidebarHeading({ title }: Props) {
  return <div className='opacity-50'>{title}</div>;
}
