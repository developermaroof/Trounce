import React from "react";

interface SectionHeaderProps {
  title: string;
  description: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  description,
}) => {
  return (
    <div className="mb-6">
      <h1 className="text-[16px] font-semibold mb-2">{title}</h1>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
};

export default SectionHeader;
