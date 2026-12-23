import { Table } from '@radix-ui/themes'
import { useTranslation } from "react-i18next";

// Amounts live here (not in the JSON); the JSON only holds the wording.
const rows = [
  { id: "upto1", mcm: "40,000" },
  { id: "from1to3", mcm: "30,000" },
  { id: "from3to5", mcm: "20,000" },
];

// Benefit keys per column, in the original display order.
const columns = [
  { id: "women", benefits: ["tuition", "mcm", "womenMerit"] },
  { id: "others", benefits: ["tuition", "mcm"] },
  { id: "scstWomen", benefits: ["tuition", "womenMerit", "messing", "pocket", "hostelRent"] },
  { id: "scstOthers", benefits: ["tuition", "messing", "pocket", "hostelRent"] },
];

const ScholarshipTable = () => {
  const { t } = useTranslation("scholarshiptable");

  return (
    <Table.Root variant='surface' size="3">
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeaderCell>{t("columns.incomeLimit")}</Table.ColumnHeaderCell>
          {columns.map((col) => (
            <Table.ColumnHeaderCell key={col.id}>{t(`columns.${col.id}`)}</Table.ColumnHeaderCell>
          ))}
        </Table.Row>
      </Table.Header>

      <Table.Body>
        {rows.map((row) => (
          <Table.Row key={row.id}>
            <Table.RowHeaderCell>{t(`rows.${row.id}`)}</Table.RowHeaderCell>
            {columns.map((col) => (
              <Table.Cell key={col.id}>
                <ul className='list-disc'>
                  {col.benefits.map((b) => (
                    <li key={b}>{t(`benefits.${b}`, { amount: row.mcm })}</li>
                  ))}
                </ul>
              </Table.Cell>
            ))}
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
};

export default ScholarshipTable;