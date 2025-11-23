'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { FileText, Plus, Trash2, Edit2, X, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  files: string[];
  currentFile: string | null;
  onSelectFile: (filename: string) => void;
  onCreateFile: () => void;
  onRenameFile: (oldName: string, newName: string) => void;
  onDeleteFile: (filename: string) => void;
  isOpen: boolean;
}

export function Sidebar({
  files,
  currentFile,
  onSelectFile,
  onCreateFile,
  onRenameFile,
  onDeleteFile,
  isOpen,
}: SidebarProps) {
  const [editingFile, setEditingFile] = useState<string | null>(null);
  const [newFileName, setNewFileName] = useState('');

  if (!isOpen) return null;

  const handleStartRename = (filename: string) => {
    setEditingFile(filename);
    setNewFileName(filename.replace('.md', ''));
  };

  const handleFinishRename = () => {
    if (editingFile && newFileName) {
      onRenameFile(editingFile, newFileName);
    }
    setEditingFile(null);
    setNewFileName('');
  };

  return (
    <div className="w-64 border-r border-sidebar-border bg-sidebar h-screen flex flex-col transition-all duration-300">
      <div className="p-4 border-b border-sidebar-border flex items-center justify-between">
        <h2 className="text-sidebar-foreground font-bold tracking-wider">DRAFTS</h2>
        <Button onClick={onCreateFile} size="icon" variant="ghost" className="h-8 w-8 text-sidebar-foreground hover:text-sidebar-primary">
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <ScrollArea className="flex-1 p-2">
        <div className="space-y-1">
          {files.map((file) => (
            <div
              key={file}
              className={cn(
                "group flex items-center justify-between p-2 rounded-md cursor-pointer transition-colors",
                currentFile === file
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50"
              )}
              onClick={() => onSelectFile(file)}
            >
              {editingFile === file ? (
                <div className="flex items-center gap-2 w-full" onClick={(e) => e.stopPropagation()}>
                  <Input
                    value={newFileName}
                    onChange={(e) => setNewFileName(e.target.value)}
                    className="h-7 text-xs bg-sidebar-input border-sidebar-border"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleFinishRename();
                      if (e.key === 'Escape') setEditingFile(null);
                    }}
                  />
                  <Button size="icon" variant="ghost" className="h-6 w-6" onClick={handleFinishRename}>
                    <Check className="h-3 w-3" />
                  </Button>
                  <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => setEditingFile(null)}>
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 overflow-hidden">
                    <FileText className="h-4 w-4 shrink-0 opacity-70" />
                    <span className="truncate text-sm">{file.replace('.md', '')}</span>
                  </div>
                  <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-6 w-6 text-muted-foreground hover:text-foreground"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStartRename(file);
                      }}
                    >
                      <Edit2 className="h-3 w-3" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-6 w-6 text-muted-foreground hover:text-destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteFile(file);
                      }}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
