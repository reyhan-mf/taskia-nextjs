type Props = {
  userName: string;
};
export default function Greetsbar({ userName }: Props) {
  return (
    <div className="flex gap-[30px] items-center">
      <div className="flex h-12 border-x border-[0.5px] border-taskia-background-grey" />
      <div className="flex gap-3 items-center">
        <div className="*:text-right flex flex-col">
          <p className="text-taskia-grey text-sm w-full">Howdy,</p>
          <p className="font-bold">{userName}</p>
        </div>
      </div>
    </div>
  );
}
