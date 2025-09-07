type Props = {
  h1Content: string;
  pContent: string;
};

export default function titleComponent({ h1Content, pContent }: Props) {
  return (
    <div>
      <h1 className="font-extrabold text-[30px] leading-[45px]">{h1Content}</h1>
      <p className="leading-[21px] text-sm">{pContent}</p>
    </div>
  );
 
}
