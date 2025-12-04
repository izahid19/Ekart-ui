import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "@/utils/config";
import { Loader2, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const VerifyEmail = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("verifying");
  const [countdown, setCountdown] = useState(5);

  const verifyUser = async () => {
    try {
      const res = await axios.post(`${BASE_URL}/user/verify`, {}, { headers: { Authorization: `Bearer ${token}` } });
      if (res.data.success) {
        toast.success(res.data.message || "Email verified successfully!");
        setStatus("success");
      } else {
        setStatus("failed");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Verification failed!");
      setStatus("failed");
    }
  };

  useEffect(() => {
    verifyUser();
  }, [token]);

  useEffect(() => {
    if (status === "success" && countdown > 0) {
      const timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
      return () => clearTimeout(timer);
    } else if (status === "success" && countdown === 0) {
      navigate("/login");
    }
  }, [status, countdown, navigate]);

  return (
    <div className="flex justify-center items-center min-h-screen gradient-mesh grid-texture">
      <div className="text-center card-elevated p-8 rounded-2xl w-[420px] max-w-[90vw]">
        {status === "verifying" && (
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-12 w-12 animate-spin text-accent" />
            <h2 className="text-xl font-semibold tracking-tight">Verifying your email...</h2>
            <p className="text-muted-foreground text-sm">Please wait while we confirm your account.</p>
          </div>
        )}

        {status === "success" && (
          <div className="flex flex-col items-center gap-4">
            <CheckCircle2 className="h-16 w-16 text-green-600" />
            <h2 className="text-2xl font-semibold tracking-tight">Email Verified!</h2>
            <p className="text-muted-foreground">Redirecting to login page in <span className="font-semibold text-accent">{countdown}</span>...</p>
          </div>
        )}

        {status === "failed" && (
          <div className="flex flex-col items-center gap-4">
            <XCircle className="h-16 w-16 text-red-600" />
            <h2 className="text-2xl font-semibold tracking-tight">Verification Failed</h2>
            <p className="text-muted-foreground text-sm">The link might be invalid or expired.</p>
            <Button className="mt-3 bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => navigate("/verify-account")}>
              Resend Verification Email
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
