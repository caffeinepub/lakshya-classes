import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { StudentProfile } from "../backend";
import { FeeStatus } from "../backend";
import { useActor } from "./useActor";

export function useStudentProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<StudentProfile | null>({
    queryKey: ["studentProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerStudentProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRegisterStudent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      phone: string;
      classType: bigint;
      address: string;
    }) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.registerStudent(
        data.name,
        data.phone,
        data.classType,
        data.address,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["studentProfile"] });
    },
  });
}

export function useSubmitAdmission() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      phone: string;
      classType: bigint;
      address: string;
    }) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.submitAdmissionForm(
        data.name,
        data.phone,
        data.classType,
        data.address,
      );
    },
  });
}

export function useSubmitContact() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      phone: string;
      email: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.submitContactMessage(
        data.name,
        data.phone,
        data.email,
        data.message,
      );
    },
  });
}

export { FeeStatus };
