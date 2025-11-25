"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MathCaptchaProps {
  onVerify: (isValid: boolean) => void;
  className?: string;
}

export function MathCaptcha({ onVerify, className }: MathCaptchaProps) {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [answer, setAnswer] = useState("");
  const [isValid, setIsValid] = useState(false);
  const [error, setError] = useState("");

  const generateCaptcha = () => {
    const n1 = Math.floor(Math.random() * 10) + 1;
    const n2 = Math.floor(Math.random() * 10) + 1;
    setNum1(n1);
    setNum2(n2);
    setAnswer("");
    setIsValid(false);
    setError("");
    onVerify(false);
  };

  useEffect(() => {
    generateCaptcha();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAnswerChange = (value: string) => {
    setAnswer(value);
    setError("");

    const userAnswer = parseInt(value, 10);
    if (!isNaN(userAnswer)) {
      const correctAnswer = num1 + num2;
      const valid = userAnswer === correctAnswer;
      setIsValid(valid);
      onVerify(valid);
    } else {
      setIsValid(false);
      onVerify(false);
    }
  };

  const handleBlur = () => {
    if (answer && !isValid) {
      setError("Incorrect answer. Please try again.");
    }
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center justify-between">
        <Label htmlFor="captcha">Security Verification</Label>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={generateCaptcha}
          className="h-7 w-7 p-0"
          title="Refresh captcha"
        >
          <RefreshCw className="h-3 w-3 sm:h-4 sm:w-4" />
        </Button>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 px-3 py-2 border rounded-md bg-muted/50 min-w-[120px] justify-center">
          <span className="text-sm sm:text-base font-semibold">
            {num1} + {num2} = ?
          </span>
        </div>
        <Input
          id="captcha"
          type="number"
          placeholder="Answer"
          value={answer}
          onChange={(e) => handleAnswerChange(e.target.value)}
          onBlur={handleBlur}
          className={`flex-1 ${error ? "border-destructive" : ""}`}
          required
        />
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
