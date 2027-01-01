"use client";

import { useActionState } from "react";

import { ActionForm, SubmitButton } from "@/components/common/action-form";
import { FormField } from "@/components/common/form-field";
import { Checkbox } from "@/components/ui/checkbox";
import { ChoiceLabel, FieldError, FieldLegend, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { initialFormState } from "@/lib/validation/form-state";

import { submitDemo } from "./actions";

const scales = [
  { value: "school", label: "Cấp trường" },
  { value: "region", label: "Cấp khu vực" },
];

export function DemoForm() {
  const [state, action] = useActionState(submitDemo, initialFormState);
  const { fieldErrors, values } = state;

  return (
    <div className="w-full">
      <ActionForm state={state} action={action}>
        <FormField label="Tên" required error={fieldErrors.name}>
          {(control) => <Input {...control} name="name" defaultValue={values.name} />}
        </FormField>
        <FormField label="Email" required error={fieldErrors.email}>
          {(control) => (
            <Input {...control} name="email" type="email" defaultValue={values.email} />
          )}
        </FormField>
        <FormField
          label="Ngân sách cần"
          required
          description="Đơn vị: VNĐ"
          error={fieldErrors.budget}
        >
          {(control) => (
            <Input {...control} name="budget" inputMode="numeric" defaultValue={values.budget} />
          )}
        </FormField>
        <FormField label="Cấp quy mô" required error={fieldErrors.scale}>
          {(control) => (
            <Select name="scale" items={scales}>
              <SelectTrigger {...control}>
                <SelectValue placeholder="Chọn cấp quy mô" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {scales.map(({ value, label }) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          )}
        </FormField>
        <FormField label="Ngày diễn ra">
          {(control) => <Input {...control} name="date" type="date" defaultValue={values.date} />}
        </FormField>
        <FormField label="Mô tả">
          {(control) => <Textarea {...control} name="note" defaultValue={values.note} />}
        </FormField>
        <FieldSet>
          <FieldLegend>Lĩnh vực *</FieldLegend>
          {["Môi trường", "Giáo dục"].map((category) => (
            <ChoiceLabel key={category}>
              <Checkbox
                name="categoryIds"
                value={category}
                aria-invalid={fieldErrors.categoryIds ? true : undefined}
              />
              {category}
            </ChoiceLabel>
          ))}
          {fieldErrors.categoryIds && <FieldError>{fieldErrors.categoryIds}</FieldError>}
        </FieldSet>
        <FieldSet>
          <FieldLegend>Quyền xem</FieldLegend>
          <RadioGroup name="visibility" defaultValue="public">
            <ChoiceLabel>
              <RadioGroupItem value="public" />
              Công khai
            </ChoiceLabel>
            <ChoiceLabel>
              <RadioGroupItem value="verified" />
              Chỉ Verified
            </ChoiceLabel>
          </RadioGroup>
        </FieldSet>
        <div className="flex justify-end">
          <SubmitButton>Lưu</SubmitButton>
        </div>
      </ActionForm>
    </div>
  );
}
