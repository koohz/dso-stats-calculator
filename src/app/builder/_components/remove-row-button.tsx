"use client";

import { InputGroupButton } from "@/components/ui/input-group";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { XIcon } from "lucide-react";
import { FC, ReactNode } from "react";

interface RemoveRowButtonProps {
  disabled : boolean,
  tooltipContent?: ReactNode;
  onClick: () => void
}

const RemoveRowButton: FC<RemoveRowButtonProps> = ({
  disabled,
  onClick,
  tooltipContent = <p>Remove</p>,
}) => {
  return (
    <Tooltip disableHoverableContent>
      <TooltipTrigger asChild>
        <InputGroupButton
          type='button'
          variant='ghost'
          size='icon-xs'
          disabled={disabled}
          onClick={onClick}
          aria-label={`Remove`}>
          <XIcon />
        </InputGroupButton>
      </TooltipTrigger>
      <TooltipContent side='right'>{tooltipContent}</TooltipContent>
    </Tooltip>
  );
};

export default RemoveRowButton;
