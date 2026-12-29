import { TypeAnimation } from "react-type-animation";
import useReducedMotion from "../hooks/useReducedMotion";

const Sneak = () => {
  const reducedMotion = useReducedMotion();

  return (
    <div className="fixed inset-0 z-[100] flex justify-center items-center bg-broadcast-bg text-broadcast-crimson">
      <div className="max-w-[80%] mx-auto text-center">
        <h1 className="font-headline text-4xl font-bold uppercase tracking-tight text-broadcast-white mb-4">
          500 - Internal Server Error
        </h1>
        <p className="text-broadcast-slate text-lg">
          {reducedMotion ? (
            "Just Kidding ;)"
          ) : (
            <TypeAnimation
              sequence={[
                "Something went wrong. Please try again later",
                400,
                "Just Kidding ;)",
              ]}
              speed={99}
              preRenderFirstString={true}
            />
          )}
        </p>
      </div>
    </div>
  );
};

export default Sneak;
