import { Text, Box, Flex } from "@radix-ui/themes";
import { FieldError } from "react-hook-form";

interface FormErrorProps {
  error?: FieldError;
  helpText?: string;
}

export function FormError({ error, helpText }: FormErrorProps) {
  if (!error && !helpText) return null;

  return (
    <Box mt="1">
      {error && (
        <Text size="2" color="orange" weight="medium">
          {error.message}
        </Text>
      )}
      {helpText && !error && (
        <Text size="2" color="gray">
          {helpText}
        </Text>
      )}
    </Box>
  );
}

interface FormFieldProps {
  label: string;
  error?: FieldError;
  helpText?: string;
  children: React.ReactNode;
  stepNumber?: number;
  stepColor?: "blue" | "red" | "green";
}

export function FormField({
  label,
  error,
  helpText,
  children,
  stepNumber,
  stepColor = "blue",
}: FormFieldProps) {
  return (
    <Box>
      {stepNumber ? (
        <Box mb="2">
          <Flex align="center" gap="2">
            <Flex
              align="center"
              justify="center"
              width="24px"
              height="24px"
              style={{
                borderRadius: "50%",
                backgroundColor: `var(--${stepColor}-3)`,
                color: `var(--${stepColor}-11)`,
              }}
            >
              <Text size="1" weight="bold">
                {stepNumber}
              </Text>
            </Flex>
            <Text weight="medium">{label}</Text>
          </Flex>
        </Box>
      ) : (
        <Box mb="2">
          <Text size="2" weight="medium">
            {label}
          </Text>
        </Box>
      )}

      {children}

      <FormError error={error} helpText={helpText} />
    </Box>
  );
}
