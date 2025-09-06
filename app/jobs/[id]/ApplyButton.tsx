"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const ApplyButton =  ({ jobId }: { jobId: string }) => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [applicationStatus, setAplicationStatus] = useState<"Idle" | "Sucsess" | "error">("Idle")

  const handleApply = async () => {
    setAplicationStatus("Idle");
    if (!session) {
      router.push("/auth/signin");
      return;
    }

    try {
      const response = await fetch(`/api/jobs/${jobId}/apply`, {
        method: "POST",
        
      });
     console.log(response.status)
     if(response.status === 200){
      setAplicationStatus("Sucsess");
     }else{
      setAplicationStatus("error");
      setErrorMessage("You already Applied this job")
     }
      
    } catch (err) {
      setAplicationStatus("error")
      if(err instanceof Error){
        setErrorMessage(err.message);
      }else{
        setErrorMessage("Failed to apply for the job")
      }
    }
  };

  if(status === "loading"){
    return(<button
      disabled
      className="w-full bg-indigo-600 text-white px-6 py-3 rounded-md opacity-50 cursor-not-allowed"
    >
      Loading...
    </button>)
  }

  if(applicationStatus === "Sucsess"){
    return(<div className="text-center">
        <p className="text-green-600 font-medium mb-4">
          Application submitted successfully!
        </p>
        <Link
          href="/dashboard"
          className="text-indigo-600 hover:text-indigo-700 font-medium"
        >
          View your applications →
        </Link>
      </div>)
    
  }



  return (
    <>
    <button
      onClick={handleApply}
      className="w-full bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
    >
      Apply for this position
    </button>
     {applicationStatus === "error" && (
        <p className="mt-2 text-red-600 text-center">{errorMessage}</p>
      )}
      </>
  );
};

export default ApplyButton;
