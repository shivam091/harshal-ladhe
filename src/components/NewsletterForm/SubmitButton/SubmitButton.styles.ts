import { styled } from "@linaria/react";
import { amberAccentCss } from "@/components/common.styles";

/*
  Shares Button's boxed-icon amber surface so both read as one accent; overflow: clip hides the
  arrow as it slides off during submit.
*/
export const SubmitBtn = styled.button`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  inline-size: 2.25rem;
  block-size: 2.25rem;
  border: none;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  cursor: pointer;
  flex-shrink: 0;
  overflow: hidden;
  overflow: clip;
  ${amberAccentCss}

  &:disabled {
    cursor: not-allowed;
  }
`;

// Diagonal clip-path progress fill that sweeps across the button during submission.
export const ProgressIndicator = styled.span`
  position: absolute;
  inset-block-start: 0;
  inset-inline-end: 0;
  inline-size: 120%;
  block-size: 100%;
  clip-path: polygon(
    0% 0%,
    var(--progress) 0%,
    calc(var(--progress) + 20%) 100%,
    0% 100%
  );

  html[data-theme="light"] & {
    background: hsl(200deg 70% 70% / 0.4);
  }

  html[data-theme="dark"] & {
    background: hsl(0deg 0% 100% / 0.8);
  }
`;

// Absolutely centred so it can slide out of the clipped button on submit and back on error.
export const ArrowIconWrapper = styled.span`
  position: absolute;
  inset: 0;
  margin: auto;
  display: inline-flex;
  inline-size: fit-content;
  block-size: fit-content;
  transition: transform 300ms;
`;

// Delayed entrance so the spinner appears only once the arrow has slid out.
export const SpinnerWrapper = styled.span`
  position: absolute;
  inset: 0;
  inline-size: 100%;
  block-size: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  animation: enter-spinner 500ms both;
  animation-delay: 200ms;

  @keyframes enter-spinner {
    from {
      opacity: 0;
      transform: scale(0.25);
    }
  }
`;

/*
  A changing arc makes it clear a slow request is still working. Reduced motion slows it rather than
  stopping it, because a still spinner looks frozen.
*/
export const BtnSpinner = styled.svg`
  display: block;
  inline-size: 1.125rem;
  block-size: 1.125rem;
  animation: spin 2s linear infinite;

  circle {
    animation: spinner-dash 1.5s ease-in-out infinite;
  }

  @keyframes spinner-dash {
    0% {
      stroke-dasharray: 1 200;
      stroke-dashoffset: 0;
    }

    50% {
      stroke-dasharray: 75 200;
      stroke-dashoffset: -25;
    }

    100% {
      stroke-dasharray: 75 200;
      stroke-dashoffset: -99;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    &,
    circle {
      animation-duration: 4s;
    }
  }
`;
