import { MouseEventHandler } from "react";
import { Button } from "../ui/button";

type LoginSideProps = {
  onSwitchToRegister: () => void;
  loading: boolean;
};

const LoginSide: React.FC<LoginSideProps> = ({
  onSwitchToRegister,
  loading,
}) => {
  return (
    <div className="text-center">
      <Button
        type="button"
        variant="link"
        onClick={onSwitchToRegister}
        disabled={loading}
      >
        Don't have an account? <br /> Register here
      </Button>
    </div>
  );
};

type RegSideProps = {
  onSwitchToLogin: () => void;
  loading: boolean;
};

const RegisterSide: React.FC<RegSideProps> = ({ onSwitchToLogin, loading }) => {
  return (
    <div className="text-center">
      <Button
        type="button"
        variant="link"
        onClick={onSwitchToLogin}
        disabled={loading}
      >
        Already have an account? <br /> Login here
      </Button>
    </div>
  );
};

export { LoginSide, RegisterSide };
