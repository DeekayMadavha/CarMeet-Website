import logoImage from 'figma:asset/77ef24a24070d08e8cff3cb707bd468fd1e1f049.png';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <img
        src={logoImage}
        alt="CarMeetUp Logo"
        className="h-16 w-auto object-contain"
      />
    </div>
  );
}
