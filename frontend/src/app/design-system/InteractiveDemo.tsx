'use client';

import { useState, type FormEvent } from 'react';
import { Alert, Button, Input, Select, Textarea } from '@/components/ui';
import { Modal } from '@/components/ui/Modal';

const categories = [
  { value: 'electronics', label: 'Electronics' },
  { value: 'books', label: 'Books' },
  { value: 'clothing', label: 'Clothing' },
];

export function InteractiveDemo() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [titleError, setTitleError] = useState<string>();
  const [saved, setSaved] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const title = String(new FormData(e.currentTarget).get('title') ?? '').trim();
    setSaved(false);
    if (title.length < 3) {
      setTitleError('Title must be at least 3 characters.');
      return;
    }
    setTitleError(undefined);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSaved(true);
    }, 1000);
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <Input name="title" label="Product title" placeholder="Vintage camera" required error={titleError} />
        <Select name="category" label="Category" placeholder="Choose a category" options={categories} />
        <Textarea name="description" label="Description" hint="Markdown is not supported." />
        <Input name="search" label="With icon" icon="search" placeholder="Search products…" />
        <Input label="Disabled" disabled defaultValue="Read only" />
        <div className="flex gap-2">
          <Button type="submit" loading={loading} icon="check">Save</Button>
          <Button variant="secondary" type="reset" onClick={() => { setTitleError(undefined); setSaved(false); }}>
            Reset
          </Button>
        </div>
        {saved && <Alert tone="success" title="Product saved" />}
      </form>

      <div className="flex flex-col items-start gap-3">
        <p className="text-body text-ink-600">
          Modal built on the native <code className="font-mono text-caption">&lt;dialog&gt;</code>: focus trap,
          Escape and backdrop click close it.
        </p>
        <Button variant="danger" icon="trash" onClick={() => setOpen(true)}>Delete product</Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Delete this product?"
          footer={
            <>
              <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="danger" onClick={() => setOpen(false)}>Delete</Button>
            </>
          }
        >
          <p className="text-body text-ink-600">This action cannot be undone. Pending orders will be refunded.</p>
        </Modal>
      </div>
    </div>
  );
}
